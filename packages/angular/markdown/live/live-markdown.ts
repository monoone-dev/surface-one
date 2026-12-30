import {
  Annotation,
  Compartment,
  EditorSelection,
  EditorState,
  Prec,
  type Text,
} from "@codemirror/state";
import {
  EditorView,
  drawSelection,
  keymap,
  placeholder as placeholderText,
} from "@codemirror/view";
import {
  defaultKeymap,
  history,
  historyKeymap,
  isolateHistory,
} from "@codemirror/commands";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";

import type { EditorState as MarkdownEdit } from "../markdown-commands";
import type {
  MarkdownTextRect,
  MarkdownTextSurface,
} from "../markdown-surface";
import { diffReplacement } from "../markdown-commands";
import { type MarkdownImageResolver, inlineDataImage } from "../markdown-image";
import {
  type LiveMarkdownLabels,
  livePreview,
  markdownImageSource,
  markdownTaskLabels,
} from "./live-preview";

export type { LiveMarkdownLabels } from "./live-preview";
import {
  deleteBlockMarker,
  openLineAboveHeading,
  settleSelection,
} from "./live-blocks";
import { blockMenuKey } from "./live-block-menu";
import { blockTools } from "./live-block-tools";
import { closeFences, deleteEmptyFence, leaveLastFence } from "./live-fences";
import { highlightSyntax } from "./live-highlight";
import { liveReveal, syncRevealFocus } from "./live-reveal";
import { type BlockToolLabels, ownPlaceholder } from "./live-slash";
import {
  editTableCell,
  enterTable,
  isEditingTableCell,
  liveTables,
  moveTableCell,
  setTableCellHost,
  tableCellSelection,
} from "./live-tables";

export interface LiveMarkdownConfig {
  readonly placeholder: string;
  readonly readOnly: boolean;
  readonly attributes: Record<string, string>;
  readonly imageSource: MarkdownImageResolver | null;
  /** Names the block tools (the handles, the `/` list, the hints); `null` leaves them out. */
  readonly blockTools: BlockToolLabels | null;
}

export interface LiveMarkdownOptions extends LiveMarkdownConfig {
  readonly doc: string;
  readonly contentClass: string;
  readonly onKeydown: (event: KeyboardEvent) => void;
  readonly onPaste: (event: ClipboardEvent) => void;
  readonly onDragover: (event: DragEvent) => void;
  readonly onDrop: (event: DragEvent) => void;
  readonly onFocus: (event: FocusEvent) => void;
  readonly onBlur: (event: FocusEvent) => void;
  readonly onSelection: () => void;
  readonly scrollMarginBottom?: () => number;
  readonly onIndent?: (direction: 1 | -1) => boolean;
  /** The task boxes' accessible names (default: the `$localize`d English ones). */
  readonly labels?: LiveMarkdownLabels;
}

const programmatic = Annotation.define<boolean>();

export class LiveMarkdownSurface
  extends EventTarget
  implements MarkdownTextSurface
{
  private readonly editable = new Compartment();
  private readonly hint = new Compartment();
  private readonly attrs = new Compartment();
  private readonly images = new Compartment();
  private readonly blocks = new Compartment();
  private readonly options: LiveMarkdownOptions;
  private config: LiveMarkdownConfig;
  readonly view: EditorView;

  constructor(parent: HTMLElement, options: LiveMarkdownOptions) {
    super();
    this.options = options;
    this.config = {
      placeholder: options.placeholder,
      readOnly: options.readOnly,
      attributes: options.attributes,
      imageSource: options.imageSource,
      blockTools: options.blockTools,
    };
    this.view = new EditorView({
      parent,
      state: this.createState(options.doc, 0),
    });
    Object.defineProperty(this.view.contentDOM, "markdownSurface", {
      value: this,
    });
    setTableCellHost(this.view, options);
    // A table cell takes the focus from the text, but not from the editor.
    const outside = (event: FocusEvent) =>
      event.target !== this.view.contentDOM &&
      !this.view.contentDOM.contains(event.relatedTarget as Node | null);
    this.view.contentDOM.addEventListener("focusin", (event) => {
      if (outside(event)) options.onFocus(event);
    });
    this.view.contentDOM.addEventListener("focusout", (event) => {
      if (outside(event)) options.onBlur(event);
    });
  }

  private createState(doc: string, caret: number): EditorState {
    const options = this.options;
    return EditorState.create({
      doc,
      selection: EditorSelection.cursor(Math.min(caret, doc.length)),
      extensions: [
        history(),
        drawSelection(),
        // Above the markdown keymap, which has its own Enter and Backspace.
        Prec.highest(
          keymap.of([
            {
              key: "Backspace",
              run: (view) =>
                deleteEmptyFence(view) ||
                deleteBlockMarker(view, () => options.onIndent?.(-1) ?? false),
            },
            { key: "Enter", run: openLineAboveHeading },
            {
              key: "ArrowDown",
              run: (view) => leaveLastFence(view) || enterTable(view, 1),
            },
            { key: "ArrowUp", run: (view) => enterTable(view, -1) },
          ]),
        ),
        keymap.of([
          {
            key: "Tab",
            run: (view) =>
              moveTableCell(view, 1) || (options.onIndent?.(1) ?? false),
            shift: (view) =>
              moveTableCell(view, -1) || (options.onIndent?.(-1) ?? false),
          },
          ...defaultKeymap,
          ...historyKeymap,
        ]),
        markdown({ base: markdownLanguage, extensions: highlightSyntax }),
        EditorView.lineWrapping,
        EditorView.scrollMargins.of(() => ({
          bottom: options.scrollMarginBottom?.() ?? 0,
        })),
        options.labels ? markdownTaskLabels.of(options.labels) : [],
        liveReveal,
        settleSelection,
        closeFences,
        livePreview,
        liveTables,
        this.images.of(imageExtension(this.config.imageSource)),
        this.editable.of(editableExtensions(this.config.readOnly)),
        this.hint.of(hintExtensions(this.config.placeholder)),
        this.blocks.of(blockExtensions(this.config)),
        this.attrs.of(this.contentAttributes(this.config.attributes)),
        Prec.highest(
          EditorView.domEventHandlers({
            keydown: (event, view) => {
              if (blockMenuKey(view, event)) return true;
              options.onKeydown(event);
              return event.defaultPrevented;
            },
            paste: (event) => {
              options.onPaste(event);
              return event.defaultPrevented;
            },
            dragover: (event) => {
              options.onDragover(event);
              return event.defaultPrevented;
            },
            drop: (event) => {
              options.onDrop(event);
              return event.defaultPrevented;
            },
            focus: (event, view) => {
              if (!isInside(view, event.relatedTarget)) options.onFocus(event);
              return false;
            },
            blur: (event, view) => {
              if (!isInside(view, event.relatedTarget)) options.onBlur(event);
              return false;
            },
          }),
        ),
        EditorView.updateListener.of((update) => {
          const external = update.transactions.some((tr) =>
            tr.annotation(programmatic),
          );
          if (update.docChanged && !external) {
            this.dispatchEvent(new Event("input"));
          }
          if (update.selectionSet || update.docChanged) {
            options.onSelection();
          }
        }),
      ],
    });
  }

  private contentAttributes(attributes: Record<string, string>) {
    return EditorView.contentAttributes.of({
      ...attributes,
      class: this.options.contentClass,
    });
  }

  private text: { readonly doc: Text; readonly value: string } | null = null;

  // Read several times per key press (the binding, the caller, the echo back): joined once.
  get value(): string {
    const { doc } = this.view.state;
    if (this.text?.doc !== doc) {
      this.text = { doc, value: doc.toString() };
    }
    return this.text.value;
  }

  set value(next: string) {
    const current = this.value;
    if (next === current) {
      return;
    }
    const { start, end, text } = diffReplacement(current, next);
    this.view.dispatch({
      changes: { from: start, to: end, insert: text },
      annotations: programmatic.of(true),
    });
  }

  /**
   * A command's text and selection in one step, so one undo takes back both; raises one `input`.
   */
  applyEdit(edit: MarkdownEdit): void {
    const current = this.value;
    if (isEditingTableCell(this.view)) {
      editTableCell(
        this.view,
        edit.value,
        edit.selectionStart,
        edit.selectionEnd,
      );
      return;
    }
    const { start, end, text } = diffReplacement(current, edit.value);
    const changed = edit.value !== current;
    this.view.focus();
    this.view.dispatch({
      ...(changed ? { changes: { from: start, to: end, insert: text } } : {}),
      selection: EditorSelection.single(edit.selectionStart, edit.selectionEnd),
      scrollIntoView: true,
      userEvent: "input.format",
      annotations: [programmatic.of(true), isolateHistory.of("full")],
    });
    if (changed) {
      this.dispatchEvent(new Event("input"));
    }
  }

  // A value pushed in from outside (another note loaded, Revert) starts a fresh state: an undo
  // entry mapped across the swap could restore the previous document, which autosave would write.
  replaceFromOutside(next: string): void {
    if (next === this.value) {
      return;
    }
    this.view.setState(this.createState(next, this.selectionEnd));
    syncRevealFocus(this.view);
  }

  get contentElement(): HTMLElement {
    return this.view.contentDOM;
  }

  get selectionStart(): number {
    return (
      tableCellSelection(this.view)?.from ?? this.view.state.selection.main.from
    );
  }

  get selectionEnd(): number {
    return (
      tableCellSelection(this.view)?.to ?? this.view.state.selection.main.to
    );
  }

  setSelectionRange(start: number, end: number): void {
    const length = this.view.state.doc.length;
    const anchor = Math.max(0, Math.min(start, length));
    const head = Math.max(0, Math.min(end, length));
    this.view.dispatch({
      selection: EditorSelection.single(anchor, head),
      scrollIntoView: true,
      annotations: programmatic.of(true),
    });
  }

  focus(): void {
    if (!isEditingTableCell(this.view)) this.view.focus();
  }

  rectAt(start: number, end: number): MarkdownTextRect | null {
    const length = this.view.state.doc.length;
    const from = this.view.coordsAtPos(Math.min(start, length), 1);
    const to = this.view.coordsAtPos(Math.min(end, length), -1) ?? from;
    if (!from || !to) {
      return null;
    }
    return {
      top: from.top,
      left: from.left,
      right: Math.max(from.right, to.right),
      bottom: Math.max(from.bottom, to.bottom),
    };
  }

  configure(config: LiveMarkdownConfig): void {
    const imagesChanged = config.imageSource !== this.config.imageSource;
    this.config = config;
    this.view.dispatch({
      effects: [
        this.editable.reconfigure(editableExtensions(config.readOnly)),
        this.hint.reconfigure(hintExtensions(config.placeholder)),
        this.blocks.reconfigure(blockExtensions(config)),
        this.attrs.reconfigure(this.contentAttributes(config.attributes)),
        ...(imagesChanged
          ? [this.images.reconfigure(imageExtension(config.imageSource))]
          : []),
      ],
    });
  }

  destroy(): void {
    this.view.destroy();
  }
}

function isInside(view: EditorView, target: EventTarget | null): boolean {
  return target instanceof Node && view.contentDOM.contains(target);
}

function imageExtension(source: MarkdownImageResolver | null) {
  return markdownImageSource.of(source ?? inlineDataImage);
}

function hintExtensions(placeholder: string) {
  return [placeholderText(placeholder), ownPlaceholder.of(placeholder !== "")];
}

function blockExtensions(config: LiveMarkdownConfig) {
  return blockTools(config.readOnly ? null : config.blockTools);
}

function editableExtensions(readOnly: boolean) {
  return [EditorState.readOnly.of(readOnly), EditorView.editable.of(!readOnly)];
}

export function createLiveMarkdown(
  parent: HTMLElement,
  options: LiveMarkdownOptions,
): LiveMarkdownSurface {
  return new LiveMarkdownSurface(parent, options);
}
