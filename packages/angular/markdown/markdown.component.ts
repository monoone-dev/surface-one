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
} from "@angular/core";
import {
  type SoneDiagramController,
  createDiagramController,
  localizedDiagramLabels,
} from "./markdown-diagrams";
import { SONE_MERMAID } from "./markdown-mermaid";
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

  protected readonly blocks = computed<MarkdownBlock[]>(() =>
    renderBlocks(this.source() ?? "", { breaks: this.breaks() }, this.cache),
  );

  constructor() {
    this.drawDiagrams();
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
