import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  shallowRef,
  watchEffect,
  type PropType,
} from "vue";

import {
  createDiagramController,
  diagramLabels,
  hasHighlightableCode,
  loadMarkdownHighlighter,
  markdownHighlighter,
  renderBlocks,
  type MarkdownHighlighter,
  type MarkdownLabels,
  type SoneDiagramController,
} from "@surface-one/core";

import { SONE_MERMAID } from "../../composables/mermaid";
import { useSoneMessages } from "../../composables/messages";

export type SoneMarkdownSize = "default" | "sm";

/**
 * `<sone-markdown>` — read-only markdown, rendered block by block and sanitized with
 * DOMPurify (`marked` and `dompurify` are optional peer dependencies). Untrusted input is
 * fine: raw HTML is escaped, links open in a new tab, images render only from inline
 * `data:` URLs. Without a DOM there is no sanitizer, so the server renders the empty host
 * and the browser fills it in once mounted. With `provideSoneMermaid`, ```mermaid blocks
 * are drawn as diagrams (`mermaid` is an optional peer dependency too).
 */
export const SoneMarkdown = defineComponent({
  name: "SoneMarkdown",
  props: {
    /** The markdown to show. */
    source: { type: String as PropType<string | null>, default: "" },
    /** `sm` for denser surfaces such as side panels. */
    size: { type: String as PropType<SoneMarkdownSize>, default: "default" },
    /** Single newlines become line breaks (GitHub comments style). */
    breaks: { type: Boolean, default: true },
  },
  setup(props) {
    const messages = useSoneMessages();
    const mounted = ref(false);
    onMounted(() => {
      mounted.value = true;
    });
    const labels = computed<MarkdownLabels>(() => ({
      image: messages.value.markdownImage,
      imageBlocked: messages.value.markdownImageBlocked,
      task: messages.value.markdownTask,
      callout: messages.value.markdownCallout,
    }));
    // A fresh cache whenever the labels change: the cached HTML has them baked in.
    const cache = computed(() => {
      void labels.value;
      return new Map<string, string>();
    });
    const highlight = shallowRef<MarkdownHighlighter | null>(
      markdownHighlighter(),
    );
    const blocks = computed(() =>
      mounted.value
        ? renderBlocks(
            props.source ?? "",
            {
              breaks: props.breaks,
              labels: labels.value,
              highlight: highlight.value,
            },
            cache.value,
          )
        : [],
    );

    // The syntax highlighter is loaded by the first code block it can colour.
    watchEffect(() => {
      if (highlight.value || !hasHighlightableCode(blocks.value)) return;
      loadMarkdownHighlighter().then(
        (loaded) => {
          highlight.value = loaded;
        },
        // Offline: the code stays plain.
        () => undefined,
      );
    });

    const load = inject(SONE_MERMAID, null);
    const host = ref<HTMLElement>();
    const strings = computed(() => diagramLabels(messages.value));
    let diagrams: SoneDiagramController | undefined;
    const draw = (): void => {
      if (!load || !host.value) return;
      diagrams ??= createDiagramController(host.value);
      diagrams.sync({ load, labels: strings.value });
    };
    onMounted(draw);
    onUpdated(draw);
    onBeforeUnmount(() => diagrams?.destroy());

    return () =>
      h(
        "sone-markdown",
        {
          ref: host,
          class: "markdown",
          "data-slot": "markdown",
          "data-size": props.size,
        },
        blocks.value.map((block) =>
          h("div", {
            key: block.key,
            class: "markdown-block",
            innerHTML: block.html,
          }),
        ),
      );
  },
});
