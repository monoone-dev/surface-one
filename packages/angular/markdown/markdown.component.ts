import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
} from "@angular/core";
import {
  type SoneDiagramController,
  createDiagramController,
  localizedDiagramLabels,
} from "./markdown-diagrams";
import { SONE_MERMAID } from "./markdown-mermaid";
import {
  type MarkdownHighlighter,
  hasHighlightableCode,
  loadMarkdownHighlighter,
  markdownHighlighter,
} from "./markdown-highlight";
import { type MarkdownBlock, renderBlocks } from "./markdown-render";

export type MarkdownSize = "default" | "sm";

@Component({
  selector: "sone-markdown",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: "./markdown.component.html",
  host: {
    class: "markdown",
    "data-slot": "markdown",
    "[attr.data-size]": "size()",
  },
})
export class SoneMarkdownComponent {
  readonly source = input<string | null | undefined>("");
  readonly size = input<MarkdownSize>("default");
  readonly breaks = input(true, { transform: booleanAttribute });

  private readonly cache = new Map<string, string>();

  // Null while the page is rendered on the server and hydrated, so both draw the same markup.
  private readonly highlight = signal<MarkdownHighlighter | null>(null);

  protected readonly blocks = computed<MarkdownBlock[]>(() =>
    renderBlocks(
      this.source() ?? "",
      { breaks: this.breaks(), highlight: this.highlight() },
      this.cache,
    ),
  );

  constructor() {
    this.colourCode();
    this.drawDiagrams();
  }

  /** The syntax highlighter is loaded by the first code block it can colour. */
  private colourCode(): void {
    let destroyed = false;
    inject(DestroyRef).onDestroy(() => (destroyed = true));
    afterRenderEffect(() => {
      if (this.highlight() || !hasHighlightableCode(this.blocks())) return;
      const ready = markdownHighlighter();
      if (ready) {
        this.highlight.set(ready);
        return;
      }
      loadMarkdownHighlighter().then(
        (loaded) => {
          if (!destroyed) this.highlight.set(loaded);
        },
        // Offline: the code stays plain.
        () => undefined,
      );
    });
  }

  /** With `provideSoneMermaid`, ```mermaid blocks are drawn once they are on screen. */
  private drawDiagrams(): void {
    const load = inject(SONE_MERMAID, { optional: true });
    if (!load) return;
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let diagrams: SoneDiagramController | undefined;
    let labels: ReturnType<typeof localizedDiagramLabels> | undefined;
    // Browser only, after each render of new blocks.
    afterRenderEffect(() => {
      this.blocks();
      diagrams ??= createDiagramController(host);
      labels ??= localizedDiagramLabels();
      diagrams.sync({ load, labels });
    });
    inject(DestroyRef).onDestroy(() => diagrams?.destroy());
  }
}
