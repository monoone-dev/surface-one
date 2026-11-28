import { useMemo, useState, type ReactElement, type ReactNode } from "react";
import {
  Platform,
  ScrollView,
  Text,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from "react-native";

import {
  diagramProblemMessage,
  readDiagramSource,
  type SoneDiagramProblem,
  type SoneDiagramTheme,
} from "@surface-one/core/diagram";
import { diagramLabels } from "@surface-one/core/messages";

import { useSoneMessages } from "../../context/messages";
import { useSoneTheme, type SoneTheme } from "../../theme/context";
import { fontFamily } from "../../theme/style";
import { mix, over } from "../../utils/color";
import { SoneDisclosure } from "../disclosure/disclosure";

export type {
  SoneDiagramProblem,
  SoneDiagramTheme,
  SoneDiagramType,
} from "@surface-one/core/diagram";

/**
 * What a canvas gets. Everything but the two callbacks is plain data, so an Expo DOM
 * component can take these props as they are (`@surface-one/react-native/diagram-canvas`
 * draws them).
 */
export interface SoneDiagramCanvasProps {
  /** The checked Mermaid code. */
  readonly code: string;
  /** The diagram's kind, translated (`Flowchart`). */
  readonly typeName: string;
  readonly theme: SoneDiagramTheme;
  /** The drawing is on screen. */
  readonly onDrawn: () => void;
  /** Mermaid could not load (`unavailable`) or could not draw the code (`error`). */
  readonly onError: (problem: "error" | "unavailable") => void;
}

export interface SoneMermaidDiagramProps extends Omit<ViewProps, "children"> {
  /** The text of a ```mermaid block. Treated as hostile input. */
  readonly source: string;
  /**
   * Draws in a DOM — React Native has none, and Mermaid needs one: on a phone return an
   * Expo DOM component (or a WebView) around `SoneDiagramDomCanvas`. Without it the
   * source is shown.
   */
  readonly renderCanvas?: (props: SoneDiagramCanvasProps) => ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}

const SYSTEM_FONT = "-apple-system, system-ui, sans-serif";
const SERIES = [
  "chart1",
  "chart2",
  "chart3",
  "chart4",
  "chart5",
  "chart6",
  "chart7",
  "chart8",
] as const;

/** The diagram colours of the theme — the tokens the web reads from CSS. */
function diagramTheme({
  tokens: t,
  scheme,
  fonts,
}: SoneTheme): SoneDiagramTheme {
  const background = over(t.prosePreBg, t.surfaceBase);
  const paint = (colour: string): string => over(colour, background);
  const series = SERIES.map((name) => paint(t[name]));
  return {
    dark: scheme === "dark",
    fontFamily: fonts.sans ? `${fonts.sans}, ${SYSTEM_FONT}` : SYSTEM_FONT,
    fontSize: t.fontSizeMd,
    background,
    node: paint(t.surfaceRaised),
    nodeBorder: paint(t.accentEdge),
    text: paint(t.textPrimary),
    line: paint(t.textSecondary),
    group: paint(t.accentSoft),
    note: paint(t.warningSoft),
    noteBorder: paint(t.warning),
    series,
    seriesFill: series.map((colour) => mix(colour, background, 0.2)),
  };
}

// Out of flow and invisible until it has drawn: it keeps working beside the source.
const PENDING: ViewStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  opacity: 0,
};

/**
 * `<SoneMermaidDiagram>` — one ```mermaid block of a note, for the app's markdown view
 * (React Native has no `sone-markdown`). Flowcharts, sequence, state, entity relationship
 * and class diagrams, mind maps and timelines are drawn; anything else, a source that is
 * not allowed or one Mermaid cannot draw shows the code with a short note. The code stays
 * on screen until the drawing is there, and behind “Diagram source” after that.
 */
export function SoneMermaidDiagram({
  source,
  renderCanvas,
  style,
  ...rest
}: SoneMermaidDiagramProps): ReactElement {
  const theme = useSoneTheme();
  const t = theme.tokens;
  const messages = useSoneMessages();
  const labels = useMemo(() => diagramLabels(messages), [messages]);
  const diagram = useMemo(() => readDiagramSource(source), [source]);
  const colours = useMemo(() => diagramTheme(theme), [theme]);
  const [result, setResult] = useState<{
    readonly code: string;
    readonly state: "drawn" | "error" | "unavailable";
  } | null>(null);
  const state = result?.code === diagram.code ? result.state : null;
  const problem: SoneDiagramProblem | null =
    diagram.status !== "ok"
      ? diagram.status
      : !renderCanvas
        ? "unavailable"
        : state === "error" || state === "unavailable"
          ? state
          : null;
  const drawn = !problem && state === "drawn";

  const code = (
    <ScrollView
      horizontal
      tabIndex={0}
      style={{
        flexGrow: 0,
        backgroundColor: t.prosePreBg,
        borderColor: t.prosePreBorder,
        borderWidth: t.borderWidthThin,
        borderRadius: t.radiusMd,
      }}
      contentContainerStyle={{ padding: t.space3 }}
    >
      <Text
        selectable
        style={{
          color: t.textPrimary,
          fontFamily:
            fontFamily(theme, "mono") ??
            Platform.select({ ios: "Menlo", default: "monospace" }),
          fontSize: t.fontSizeSm,
        }}
      >
        {source.replace(/\n+$/, "")}
      </Text>
    </ScrollView>
  );

  return (
    <View {...rest} style={[{ gap: t.space2 }, style]}>
      {problem ? (
        <View
          role="note"
          style={{
            paddingVertical: t.space2,
            paddingHorizontal: t.space3,
            backgroundColor: t.warningSoft,
            borderColor: t.borderSubtle,
            borderWidth: t.borderWidthThin,
            borderRadius: t.radiusSm,
          }}
        >
          <Text
            style={{
              color: t.textPrimary,
              fontFamily: fontFamily(theme),
              fontSize: t.fontSizeSm,
            }}
          >
            {diagramProblemMessage(problem, diagram.keyword, labels)}
          </Text>
        </View>
      ) : null}
      {diagram.status === "ok" && renderCanvas && !problem ? (
        <View
          key={diagram.code}
          collapsable={false}
          aria-hidden={!drawn}
          style={
            drawn
              ? {
                  padding: t.space3,
                  backgroundColor: colours.background,
                  borderColor: t.prosePreBorder,
                  borderWidth: t.borderWidthThin,
                  borderRadius: t.radiusMd,
                }
              : PENDING
          }
        >
          {renderCanvas({
            code: diagram.code,
            typeName: labels.types[diagram.type],
            theme: colours,
            onDrawn: () => setResult({ code: diagram.code, state: "drawn" }),
            onError: (next) => setResult({ code: diagram.code, state: next }),
          })}
        </View>
      ) : null}
      {drawn ? (
        <SoneDisclosure summary={labels.source}>{code}</SoneDisclosure>
      ) : (
        code
      )}
    </View>
  );
}
