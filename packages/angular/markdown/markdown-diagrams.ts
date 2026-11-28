// Turns the ```mermaid code blocks of rendered markdown into diagrams, in place. Every
// state keeps something readable: the code while Mermaid loads, a note above the code when
// the diagram is not drawn, and the drawing with its source in a disclosure. Framework-free:
// `sone-markdown` and its Vue and React twins call `sync()` after they render.
import {
  drawDiagram,
  loadMermaid,
  nextDiagramId,
  type SoneDrawnDiagram,
  type SoneMermaidLoader,
} from "./markdown-diagram-draw";
import {
  SONE_DIAGRAM_LABELS_EN,
  diagramProblemMessage,
  readDiagramSource,
  type SoneDiagramLabels,
  type SoneDiagramProblem,
  type SoneDiagramSource,
  type SoneDiagramTheme,
} from "./markdown-diagram-source";

/** `$localize`d English where Angular provides it, plain English otherwise. */
export function localizedDiagramLabels(): SoneDiagramLabels {
  if (typeof $localize !== "function") return SONE_DIAGRAM_LABELS_EN;
  return {
    types: {
      flowchart: $localize`:A kind of diagram:Flowchart`,
      sequence: $localize`:A kind of diagram:Sequence diagram`,
      state: $localize`:A kind of diagram:State diagram`,
      mindmap: $localize`:A kind of diagram:Mind map`,
      er: $localize`:A kind of diagram:Entity relationship diagram`,
      class: $localize`:A kind of diagram:Class diagram`,
      timeline: $localize`:A kind of diagram:Timeline`,
    },
    description: (type, content) =>
      $localize`${type}:type:: ${content}:content:`,
    source: $localize`:Disclosure holding a diagram's source text:Diagram source`,
    scrollHint: $localize`:Hint for a wide diagram:Scroll the diagram horizontally`,
    unsupported: (kind) =>
      $localize`Diagrams of the “${kind}:kind:” kind are not drawn. The source is shown below.`,
    blocked: $localize`This diagram uses content that is not allowed, so it is not drawn. The source is shown below.`,
    error: $localize`This diagram could not be drawn. The source is shown below.`,
    unavailable: $localize`The diagram renderer is not available. The source is shown below.`,
  };
}

const SERIES = [1, 2, 3, 4, 5, 6, 7, 8];

/**
 * The theme as the tokens resolve where the diagram sits. Colours are painted over the
 * surface on a canvas, so any CSS colour (oklch, color-mix, alpha) reaches Mermaid as hex.
 */
export function readDiagramTheme(element: HTMLElement): SoneDiagramTheme {
  const doc = element.ownerDocument;
  const view = doc.defaultView!;
  const probe = doc.createElement("span");
  probe.hidden = true;
  element.appendChild(probe);
  const canvas = doc.createElement("canvas");
  canvas.width = canvas.height = 1;
  const paint = canvas.getContext?.("2d", { willReadFrequently: true });

  const token = (name: string, fallback: string): string => {
    probe.style.color = `var(${name}, ${fallback})`;
    return view.getComputedStyle(probe).color || fallback;
  };
  const flat = (colour: string, under: string, alpha = 1): string => {
    if (!paint) return colour;
    paint.globalAlpha = 1;
    paint.fillStyle = under;
    paint.fillRect(0, 0, 1, 1);
    paint.globalAlpha = alpha;
    paint.fillStyle = colour;
    paint.fillRect(0, 0, 1, 1);
    const [r, g, b] = paint.getImageData(0, 0, 1, 1).data;
    const hex = (n: number) => n.toString(16).padStart(2, "0");
    return `#${hex(r!)}${hex(g!)}${hex(b!)}`;
  };

  const base = flat(token("--surface-base", "#ffffff"), "#ffffff");
  const background = flat(token("--prose-pre-bg", base), base);
  const over = (name: string, fallback: string, alpha = 1): string =>
    flat(token(name, fallback), background, alpha);
  const [r, g, b] = [1, 3, 5].map((i) =>
    parseInt(background.slice(i, i + 2), 16),
  );
  const series = SERIES.map((n) => over(`--chart-${n}`, "#6b7280"));

  probe.style.fontFamily = "var(--font-sans, sans-serif)";
  probe.style.fontSize = "var(--font-size-sm, 14px)";
  const font = view.getComputedStyle(probe);
  const theme: SoneDiagramTheme = {
    dark: 0.299 * r! + 0.587 * g! + 0.114 * b! < 128,
    fontFamily: font.fontFamily || "sans-serif",
    fontSize: parseFloat(font.fontSize) || 14,
    background,
    node: over("--surface-raised", "#ffffff"),
    nodeBorder: over("--accent-edge", "#6b7280"),
    text: over("--text-primary", "#111827"),
    line: over("--text-secondary", "#6b7280"),
    group: over("--accent-soft", "#f3f4f6"),
    note: over("--warning-soft", "#fef3c7"),
    noteBorder: over("--warning", "#b45309"),
    series,
    seriesFill: series.map((colour) => flat(colour, background, 0.2)),
  };
  probe.remove();
  return theme;
}

interface Entry {
  readonly frame: HTMLElement;
  readonly code: HTMLElement;
  readonly source: SoneDiagramSource;
  /** What the frame should show; a draw that finishes late checks it. */
  wanted: string;
  scroll?: HTMLElement;
}

export interface SoneDiagramOptions {
  readonly load: SoneMermaidLoader;
  readonly labels: SoneDiagramLabels;
}

export interface SoneDiagramController {
  /** Call after the markdown under the host was (re)rendered, or the labels changed. */
  sync(options: SoneDiagramOptions): void;
  destroy(): void;
}

const CACHE_LIMIT = 50;

export function createDiagramController(
  host: HTMLElement,
): SoneDiagramController {
  const doc = host.ownerDocument;
  const view = doc.defaultView!;
  const entries = new Map<HTMLElement, Entry>();
  const cache = new Map<string, SoneDrawnDiagram>();
  let options: SoneDiagramOptions | null = null;
  let unwatch: (() => void) | null = null;
  let destroyed = false;

  const overflow = (entry: Entry): void => {
    const scroll = entry.scroll;
    if (!scroll || !options) return;
    const hint = entry.frame.querySelector<HTMLElement>(
      ".markdown-diagram-scroll-hint",
    )!;
    hint.textContent = options.labels.scrollHint;
    hint.hidden = scroll.scrollWidth <= scroll.clientWidth + 1;
    // A scrolling region has to be reachable, and named, from the keyboard.
    if (scroll.scrollWidth > scroll.clientWidth + 1) {
      scroll.tabIndex = 0;
      scroll.setAttribute("role", "group");
      scroll.setAttribute(
        "aria-label",
        options.labels.types[entry.source.type!],
      );
    } else {
      scroll.removeAttribute("tabindex");
      scroll.removeAttribute("role");
      scroll.removeAttribute("aria-label");
    }
  };
  const resizes =
    typeof view.ResizeObserver === "function"
      ? new view.ResizeObserver((changes) => {
          for (const { target } of changes) {
            const entry = entries.get(target.parentElement!);
            if (entry) overflow(entry);
          }
        })
      : null;

  /** The code, with a note above it when `problem` says why it is not a drawing. */
  const showCode = (entry: Entry, problem?: SoneDiagramProblem): void => {
    const { frame, code, source } = entry;
    if (entry.scroll) resizes?.unobserve(entry.scroll);
    entry.scroll = undefined;
    frame.replaceChildren(code);
    frame.dataset["state"] = problem ?? "loading";
    if (!problem || !options) return;
    const note = doc.createElement("p");
    note.className = "markdown-diagram-notice";
    note.textContent = diagramProblemMessage(
      problem,
      source.keyword,
      options.labels,
    );
    frame.prepend(note);
  };

  const showDrawing = (entry: Entry, drawn: SoneDrawnDiagram): void => {
    const { frame, code } = entry;
    let scroll = entry.scroll;
    if (!scroll) {
      scroll = doc.createElement("div");
      scroll.className = "markdown-diagram-scroll";
      const canvas = doc.createElement("div");
      canvas.className = "markdown-diagram-canvas";
      canvas.setAttribute("role", "img");
      scroll.append(canvas);
      const details = doc.createElement("details");
      details.className = "markdown-diagram-source";
      details.append(doc.createElement("summary"), code);
      const hint = doc.createElement("p");
      hint.className = "markdown-diagram-scroll-hint";
      hint.hidden = true;
      frame.replaceChildren(scroll, hint, details);
      entry.scroll = scroll;
      resizes?.observe(scroll);
    }
    const canvas = scroll.firstElementChild!;
    const { types, description, source } = options!.labels;
    const type = types[entry.source.type!];
    canvas.setAttribute(
      "aria-label",
      drawn.content ? description(type, drawn.content) : type,
    );
    // Cleaned by `sanitizeDiagramSvg`; fresh ids, since one source may appear twice.
    canvas.innerHTML = drawn.markup.replaceAll(drawn.id, nextDiagramId());
    frame.querySelector("summary")!.textContent = source;
    frame.dataset["state"] = "drawn";
    overflow(entry);
  };

  const draw = async (entry: Entry): Promise<void> => {
    const { source, frame } = entry;
    if (source.status !== "ok" || !options) return;
    const { load, labels } = options;
    const theme = readDiagramTheme(host);
    const key = JSON.stringify([theme, labels.types, source.code]);
    if (entry.wanted === key) return;
    entry.wanted = key;
    const cached = cache.get(key);
    if (cached) {
      showDrawing(entry, cached);
      return;
    }
    // False once a newer render, theme or the end of the component replaced this one.
    const wanted = (): boolean =>
      !destroyed && host.contains(frame) && entry.wanted === key;
    let problem: SoneDiagramProblem = "unavailable";
    try {
      const mermaid = await loadMermaid(load);
      problem = "error";
      const drawn = await drawDiagram(mermaid, source.code, theme, doc, wanted);
      if (cache.size >= CACHE_LIMIT) cache.delete(cache.keys().next().value!);
      cache.set(key, drawn);
      if (wanted()) showDrawing(entry, drawn);
    } catch {
      if (!wanted()) return;
      entry.wanted = "";
      showCode(entry, problem);
    }
  };

  /** Redraws when the skin, the colour mode or the accent changes. */
  const watchTheme = (): (() => void) => {
    let frame = 0;
    const redraw = (): void => {
      view.cancelAnimationFrame?.(frame);
      frame = view.requestAnimationFrame(() => {
        for (const entry of entries.values()) {
          if (entry.frame.dataset["state"] === "drawn") void draw(entry);
        }
      });
    };
    // Theme attributes anywhere (a themed subtree); classes and styles on the roots only.
    const attributes = new view.MutationObserver(redraw);
    attributes.observe(doc.documentElement, {
      subtree: true,
      attributeFilter: ["data-theme", "data-skin", "data-accent"],
    });
    const roots = new view.MutationObserver(redraw);
    for (const target of [doc.documentElement, doc.body]) {
      roots.observe(target, { attributeFilter: ["class", "style"] });
    }
    const scheme = view.matchMedia?.("(prefers-color-scheme: dark)");
    scheme?.addEventListener("change", redraw);
    return () => {
      attributes.disconnect();
      roots.disconnect();
      scheme?.removeEventListener("change", redraw);
      view.cancelAnimationFrame?.(frame);
    };
  };

  return {
    sync(next) {
      if (destroyed) return;
      const relabel = options !== null && options.labels !== next.labels;
      options = next;
      for (const [frame, entry] of entries) {
        if (host.contains(frame)) continue;
        if (entry.scroll) resizes?.unobserve(entry.scroll);
        entries.delete(frame);
      }
      for (const code of host.querySelectorAll("code.language-mermaid")) {
        const block = code.closest<HTMLElement>(".markdown-code");
        if (!block) continue;
        let frame = block.closest<HTMLElement>(".markdown-diagram");
        if (frame && entries.has(frame)) continue;
        // A frame left by an earlier controller (a remounted component) is taken over.
        if (!frame) {
          frame = doc.createElement("div");
          frame.className = "markdown-diagram";
          block.replaceWith(frame);
          frame.append(block);
        }
        const entry: Entry = {
          frame,
          code: block,
          source: readDiagramSource(code.textContent ?? ""),
          wanted: "",
        };
        entries.set(frame, entry);
        const { status } = entry.source;
        if (status !== "ok") {
          showCode(entry, status);
          continue;
        }
        showCode(entry);
        unwatch ??= watchTheme();
        void draw(entry);
      }
      if (!relabel) return;
      for (const entry of entries.values()) {
        const { status } = entry.source;
        if (status !== "ok") {
          showCode(entry, status);
        } else {
          entry.wanted = "";
          void draw(entry);
        }
      }
    },
    destroy() {
      destroyed = true;
      unwatch?.();
      resizes?.disconnect();
      entries.clear();
      cache.clear();
    },
  };
}
