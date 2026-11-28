/**
 * `@surface-one/react-native/diagram-canvas` — draws a `SoneMermaidDiagram` where there is
 * a DOM: inside an Expo DOM component on a phone, or directly on React Native web. It
 * imports no React Native; `mermaid` (>= 11.15.0) and `dompurify` are optional peers.
 *
 *   "use dom";
 *   import mermaid from "mermaid";
 *   import { SoneDiagramDomCanvas } from "@surface-one/react-native/diagram-canvas";
 *
 *   export default function DiagramCanvas(props: SoneDiagramCanvasProps & { dom?: DOMProps }) {
 *     return <SoneDiagramDomCanvas {...props} mermaid={async () => mermaid} />;
 *   }
 */
import { createElement, useEffect, useRef, type ReactElement } from "react";

import { readDiagramSource } from "@surface-one/core/diagram";
import {
  drawDiagram,
  loadMermaid,
  type SoneMermaidLoader,
} from "@surface-one/core/diagram-draw";

import type { SoneDiagramCanvasProps } from "./components/mermaid-diagram/mermaid-diagram";

export type { SoneDiagramCanvasProps };
export type {
  SoneMermaid,
  SoneMermaidLoader,
} from "@surface-one/core/diagram-draw";

export interface SoneDiagramDomCanvasProps extends SoneDiagramCanvasProps {
  /** `() => import("mermaid")`. */
  readonly mermaid: SoneMermaidLoader;
}

/**
 * The drawing, strict and cleaned like on the web: Mermaid's `securityLevel: "strict"`, no
 * HTML in labels, nothing fetched. A wide diagram scrolls sideways.
 */
export function SoneDiagramDomCanvas(
  props: SoneDiagramDomCanvasProps,
): ReactElement {
  const { code, theme, typeName } = props;
  const host = useRef<HTMLDivElement>(null);
  // The latest callbacks and loader, so a new function does not redraw.
  const latest = useRef(props);
  latest.current = props;
  const colours = JSON.stringify(theme);

  // A scrolling region has to be reachable, and named, from the keyboard. The width
  // changes after drawing (the frame appears around it, the phone turns).
  useEffect(() => {
    const scroll = host.current;
    if (!scroll || typeof ResizeObserver !== "function") return;
    const observer = new ResizeObserver(() => {
      if (scroll.scrollWidth > scroll.clientWidth + 1) {
        scroll.tabIndex = 0;
        scroll.setAttribute("role", "group");
        scroll.setAttribute("aria-label", latest.current.typeName);
      } else {
        scroll.removeAttribute("tabindex");
        scroll.removeAttribute("role");
        scroll.removeAttribute("aria-label");
      }
    });
    observer.observe(scroll);
    observer.observe(scroll.firstElementChild!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let live = true;
    const draw = async (): Promise<void> => {
      const diagram = readDiagramSource(code);
      let problem: "error" | "unavailable" = "error";
      try {
        if (diagram.status !== "ok") throw new Error(diagram.status);
        problem = "unavailable";
        const mermaid = await loadMermaid(latest.current.mermaid);
        problem = "error";
        const drawn = await drawDiagram(
          mermaid,
          diagram.code,
          latest.current.theme,
          document,
        );
        const scroll = host.current;
        if (!live || !scroll) return;
        const canvas = scroll.firstElementChild!;
        canvas.innerHTML = drawn.markup;
        canvas.setAttribute(
          "aria-label",
          drawn.content ? `${typeName}: ${drawn.content}` : typeName,
        );
        latest.current.onDrawn();
      } catch {
        if (live) latest.current.onError(problem);
      }
    };
    void draw();
    return () => {
      live = false;
    };
  }, [code, colours, typeName]);

  return createElement(
    "div",
    { ref: host, style: { overflowX: "auto", width: "100%" } },
    createElement("div", { role: "img", "aria-label": typeName }),
  );
}
