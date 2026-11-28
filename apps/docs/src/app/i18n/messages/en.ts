/**
 * English — the source locale. Every other locale file is typed `Messages`, so a
 * missing or renamed key is a compile error, not a blank on the page.
 *
 * Inline markup in prose strings: `code`, **bold**, [label](/path) — paths that
 * start with `/` are localized automatically. Code samples are not translated;
 * they live in `../snippets.ts` and blocks point at them by id.
 */
/** One block of a guide page. `code` names a snippet in `../snippets.ts`. */
export type GuideBlock =
  | { readonly p: string }
  | { readonly h2: string }
  | { readonly list: readonly string[] }
  | { readonly code: string }
  | { readonly note: string };

const blocks = (b: GuideBlock[]): readonly GuideBlock[] => b;

export const en = {
  meta: {
    siteName: "SurfaceOne",
    tagline: "Calm, accessible components for Angular, Vue and React",
    description:
      "SurfaceOne is an accessible design system for Angular, Vue / Nuxt and React / Next.js: 70+ component families, framework-agnostic design tokens, six skins in light and dark, and fonts with full latin-ext coverage.",
  },
  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main",
    sectionNav: "Section",
    breadcrumb: "Breadcrumb",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    colorMode: "Colour mode",
    externalLink: "(opens in a new tab)",
    copyCode: "Copy code",
    codeSample: "{lang} code",
    copied: "Copied",
    onThisPage: "On this page",
    preview: "Live preview",
  },
  nav: {
    home: "Home",
    components: "Components",
    guide: "Guide",
    theme: "Theme",
    templates: "Templates",
    changelog: "Changelog",
    storybook: "Storybook",
    github: "GitHub",
  },
  colorMode: {
    system: "System",
    light: "Light",
    dark: "Dark",
  },
  footer: {
    madeBy: "Made by {brand}.",
    license: "Released under the MIT License.",
    resources: "Resources",
    project: "Project",
    changelog: "Changelog",
    contributing: "Contributing",
  },
  home: {
    title: "SurfaceOne — design system for Angular, Vue and React",
    eyebrow: "Now with React & Next.js",
    heading: "Build calm, accessible interfaces with SurfaceOne",
    lead: "Signal-first components for Angular, Vue / Nuxt and React / Next.js, framework-agnostic design tokens and six hand-tuned skins in light and dark — accessible by default and ready for any app.",
    getStarted: "Get started",
    browseComponents: "Browse components",
    openStorybook: "Open Storybook",
    installLabel: "Install",
    stats: {
      components: "component families",
      symbols: "components & directives",
      skins: "skins × light/dark",
      locales: "documentation languages",
    },
    featuresTitle: "Everything a product surface needs",
    features: {
      tokens: {
        title: "Tokens first",
        body: "Every colour, radius, space and shadow is a CSS custom property. Components read tokens, never raw values.",
      },
      skins: {
        title: "Six skins, two modes",
        body: "Surface, Linen, Studio, Paper, Minimalist and Neumorphism re-declare the same tokens. Light, dark or system — switched with one attribute.",
      },
      a11y: {
        title: "Accessible by default",
        body: "Real buttons, ARIA patterns from the WAI-ARIA practices, visible focus, reduced motion and AA contrast.",
      },
      signals: {
        title: "Signals & zoneless",
        body: "Standalone, OnPush, signal inputs and models. Works with zoneless Angular and server-side rendering.",
      },
      fonts: {
        title: "latin-ext everywhere",
        body: "Every bundled font ships latin and latin-ext subsets, so ą, ł, ő, ř and ș never fall back mid-word.",
      },
      frameworks: {
        title: "One system, three frameworks",
        body: "Tokens live in a framework-agnostic package. Angular, Vue / Nuxt and React / Next.js render the same markup on the same foundation.",
      },
    },
    showcaseTitle: "A taste of the components",
    showcaseLead:
      "Everything below is the real package, rendered live with the theme you picked.",
    ctaTitle: "Ship your next screen with SurfaceOne",
    ctaBody: "Install the package, load the tokens and start composing.",
    frameworks: {
      label: "Framework",
      angular: "Angular",
      vue: "Vue / Nuxt",
      react: "React / Next.js",
      installStep: "Install",
      setupAngular: "Load the styles in angular.json",
      setupVue: "Add the Nuxt module (or the SurfaceOne plugin in plain Vue)",
      setupReact:
        "Import the styles once, in the root layout (Next.js) or main.tsx",
      worksWith: "Works with",
    },
    previewLabel:
      "Live preview built from SurfaceOne components: a revenue card with a sparkline, team members with their roles, notification switches and an AI chat.",
  },
  components: {
    title: "Components",
    description:
      "Every SurfaceOne component, grouped by role: layout, elements, forms, data, navigation, overlays, page building blocks, AI chat, editor, media and flow.",
    lead: "Every component lives in its own entry point, so an app only bundles what it imports.",
    filterLabel: "Filter components",
    filterPlaceholder: "Filter by name…",
    filterClear: "Clear the filter",
    noResults: "No component matches “{query}”.",
    count: "{count} components",
    categories: {
      layout: {
        name: "Layout",
        description: "Structure a screen: sidebars, cards and dividers.",
      },
      element: {
        name: "Element",
        description:
          "The small building blocks: buttons, badges, alerts and indicators.",
      },
      form: {
        name: "Form",
        description: "Inputs, selects, switches, sliders and choice controls.",
      },
      data: {
        name: "Data",
        description: "Show records: tables, items, lists and empty states.",
      },
      navigation: {
        name: "Navigation",
        description: "Move through hierarchies.",
      },
      overlay: {
        name: "Overlay",
        description: "Dialogs, sheets, menus, tooltips and toasts.",
      },
      page: {
        name: "Page",
        description: "Headers and actions for a route.",
      },
      chat: {
        name: "AI Chat",
        description:
          "Threads, messages, bubbles and status markers for assistants.",
      },
      editor: {
        name: "Editor",
        description: "Render and write markdown.",
      },
      media: {
        name: "Media",
        description: "Recording, playback, transcripts and timelines.",
      },
      flow: {
        name: "Flow",
        description:
          "Draw diagrams and workflows: a node canvas with edges, controls, a minimap and a tool dock.",
      },
    },
    page: {
      import: "Import",
      usage: "Usage",
      api: "API reference",
      selector: "Selector",
      exportAs: "Export as",
      inputs: "Inputs",
      outputs: "Outputs",
      name: "Name",
      type: "Type",
      default: "Default",
      required: "required",
      twoWay: "two-way",
      noInputs: "No inputs.",
      openInStorybook: "Open in Storybook",
      viewSource: "View source",
      previous: "Previous",
      next: "Next",
      preview: "Preview",
      code: "Code",
      framework: "Framework",
      vueMissing: "No Vue component yet.",
      vueReadme: "See what the Vue package covers",
      nuxtNote:
        "In Nuxt, add `@surface-one/vue/nuxt` to `modules` in `nuxt.config.ts`: it auto-imports every `Sone*` component, so the import above is optional.",
      reactMissing: "No React component yet.",
      reactReadme: "See what the React package covers",
      availability: "Available in",
      available: "available",
      unavailable: "not available yet",
      nativeAvailable: "React Native has it.",
      nativeMissing: "Not in React Native yet.",
      nextNote:
        'In Next.js, use the components straight from server components: the ones that hold state are marked `"use client"` in the package.',
      kind: {
        component: "Component",
        directive: "Directive",
        pipe: "Pipe",
      },
    },
    diagrams: {
      title: "Diagrams",
      intro:
        "A `mermaid` code block is drawn as a diagram once the app hands SurfaceOne its Mermaid; without that it stays a code block. Install `mermaid` 11.15.0 or newer and add the loader once. Mermaid is loaded only when a diagram is on the page.",
      types:
        "Drawn: flowcharts, sequence, state, entity relationship and class diagrams, mind maps and timelines. Other kinds (such as `gantt` and charts of numbers), content that is not allowed and diagrams with mistakes show their source with a short note.",
      safety:
        "The source is treated as untrusted: Mermaid runs in `strict` mode without HTML in labels, directives and styling statements are removed, anything that could fetch a file is refused and the drawing is cleaned again before it reaches the page. In the editor a diagram stays editable code and is drawn in the preview.",
      native:
        "React Native has no `sone-markdown`: use `SoneMermaidDiagram` for the `mermaid` blocks of your own markdown view. Mermaid needs a DOM, so you pass it a canvas — on a phone an Expo DOM component around `SoneDiagramDomCanvas` (install `mermaid` and `dompurify`).",
    },
    entries: {
      sidebar:
        "A collapsible application sidebar with header, groups, menus, badges, a rail and an inset content area — shadcn/ui Sidebar for Angular.",
      card: "A surface that groups related content, with header, title, description, action, content and footer parts.",
      separator:
        "A one-pixel hairline between content, horizontal or vertical, decorative or semantic.",
      "scroll-area":
        "A scroll container with thin, token-coloured scrollbars and the browser's own scrolling — vertical, horizontal or both, a keyboard stop while it overflows and optional fade edges.",
      resizable:
        "Panels side by side or stacked with handles between them — drag or use the keyboard of the WAI-ARIA window splitter, with minimum and maximum sizes, collapsible panels, two-way sizes and optional saving.",
      collapsible:
        "Show and hide a region with a trigger that keeps aria-expanded and aria-controls in sync.",
      disclosure:
        "A progressive-disclosure section following the WAI-ARIA Disclosure pattern.",
      accordion:
        "Stacked sections that show and hide their content, one or several at a time, following the WAI-ARIA Accordion pattern.",
      breadcrumb:
        "The trail of links from the home page to the current one, with separators, a collapsed ellipsis and router-friendly links.",
      "navigation-menu":
        "Site navigation: links and triggers in a nav, each trigger revealing a panel of links on click, hover or the keyboard; disclosure buttons and real links, not an ARIA menu.",
      "app-bar":
        "The top bar of a screen: a back button or link, the title as a real heading with a subtitle, and trailing actions, in a header that can stick to the top and clears the notch.",
      "tab-bar":
        "Mobile-style bottom navigation: links or buttons with icons and the active tab's label, a floating pill or a full-width bar that clears the home indicator.",
      rail: "A narrow column of icon buttons beside the page for app-level places, with the current place raised, tooltips and busy, attention or ok badges.",
      "tab-strip":
        "Document tabs for a desktop window: a status dot and a note per tab, close and new-tab buttons, arrow keys and Delete or ⌘W to close.",
      mark: "An app or source mark: a small rounded tile with a gradient in one of twelve tones and a white glyph, at a preset size or any size.",
      pagination:
        "Page navigation with previous and next buttons, the current page marked and ellipses for skipped pages — composable links or a ready-made component driven by a page count.",
      alert:
        "A callout for important information, with title, description, action and five tones.",
      avatar:
        "A user image with initials fallback and a generic glyph when signed out.",
      "avatar-group":
        "Overlapping avatars with a “+N” for the rest: people with images or initials, or avatar children, capped by max, as one named group.",
      badge:
        "A compact label for status, counts or tags, with six variants and four status tints.",
      banner:
        "A one-line status callout with a leading glyph; errors and warnings are announced to screen readers.",
      "bar-chart":
        "A column chart for a short series with tick labels, a tooltip on hover and focus, arrow-key navigation and a hidden data table for screen readers.",
      "line-chart":
        "One or more series over categories or time: straight or smoothed lines, a value axis with round ticks, dots, a legend and a tooltip, with a roving focus and a hidden data table.",
      "area-chart":
        "Series drawn as filled areas, side by side or stacked, with the line chart's axis, legend, tooltip, roving focus and hidden data table.",
      "donut-chart":
        "The parts of a whole as a ring: one segment per part, the total in the centre, a legend with the values, and segments you can hover or walk with the arrow keys.",
      "bar-list":
        "A ranked list of labelled horizontal bars with the value beside each, scaled to the largest value or the total; labels can be any template.",
      button:
        "The one button: six variants, four text sizes and four square icon sizes, plus button groups.",
      icon: "Inline SVG glyphs drawn in currentColor — no icon font, no extra request.",
      kbd: "Keyboard keys and key combinations.",
      logo: "The SurfaceOne, IndexOne and Ivy marks that switch with the colour mode.",
      progress:
        "A linear progress bar, determinate or indeterminate, with an accessible progressbar role.",
      "download-progress":
        "A progress bar with a live caption and an optional cancel action.",
      meter:
        "A segmented indicator for coarse, ordinal quantities like accuracy or speed.",
      skeleton: "A pulsing placeholder sized by its host while content loads.",
      sparkline:
        "A word-sized line, area, bar or heat chart without axes in one stretched SVG, decorative by default or an image with a spoken summary.",
      spinner: "A spinning loader drawn in currentColor at any size.",
      "status-dot":
        "A small round status mark in a semantic tone, with an optional pulse and accessible name.",
      input:
        "Fields, labels, descriptions, errors and input groups with addons — native inputs styled by the system.",
      "image-picker":
        "A tappable image field over a native file input: a dashed placeholder, then the preview with change and remove buttons, holding the picked file or the URL of a stored image.",
      select: "A native select as a form control with projected options.",
      calendar:
        "A month grid to pick a date, a range or several dates, with the WAI-ARIA date-grid keys, min and max, disabled days and Intl month names.",
      "date-picker":
        "A button showing a date that opens a calendar in a popover, for one date or a range, as a form control with Intl formatting.",
      combobox:
        "A text field that filters a listbox of options as you type, with groups, an empty state, multiple picks as chips and the WAI-ARIA combobox keys, as a form control.",
      checkbox:
        "The native checkbox with an indeterminate state, paired with its label through a field, for forms and select-all lists.",
      "radio-group":
        "A set of native radios sharing one name and one value, with arrow keys and a single Tab stop, as a form control.",
      switch: "An on/off switch that works as a form control, in two sizes.",
      slider:
        "A range slider with an accent fill and a round thumb, usable as a form control.",
      "power-slider":
        "A discrete ladder as a range control that previews while dragging and commits on release.",
      segmented:
        "A single-choice segmented control rendered from data — the Light / Dark / System pattern.",
      "toggle-group":
        "Toggles, toggle groups and tabs with roving focus and every orientation.",
      "choice-card":
        "Rich radio cards where the whole card is the option, with one tab stop and arrow-key navigation.",
      "secret-field":
        "Enter, save and clear a secret such as an API key, with a set / not set status.",
      "copy-button":
        "Copy a value to the clipboard with a brief “Copied” confirmation that screen readers hear too.",
      "input-otp":
        "A one-time code input: one real field drawn as separate slots, so paste, autofill and screen readers just work.",
      "password-input":
        "A password field with a show / hide toggle, as a form control.",
      stepper:
        "Progress through a multi-step flow as dots or numbered steps, with a “Step x of y” count.",
      rating:
        "Stars for a score — a read-only image that fills fractions, or a radio group to rate with the keyboard, as a form control.",
      textarea:
        "The native multi-line field in the skin's look: autosize between a minimum and a maximum number of rows, an invalid state and a character counter that announces how many characters are left.",
      "file-upload":
        "A dropzone around the native file input: click or drop files, checked against accepted types, a size and a count limit, then listed with their size, an image preview and a remove button.",
      "input-number":
        "A number field with minus and plus buttons — a spinbutton with arrow, Page Up / Down and Home / End keys, clamped to min and max, as a form control.",
      flow: "A node canvas for diagrams and workflows — draggable nodes, curved edges with labels, connecting handles, pan and zoom, controls and a minimap.",
      dock: "A toolbar of drawing tools that docks to the top, bottom, left or right edge of a canvas, with arrow-key navigation and tooltips.",
      confirm:
        "An inline confirmation in place of a modal: title, description and error, Cancel then Confirm, focus on the action, Escape to cancel and a busy state.",
      "search-field":
        "A search box with a search glyph, a clear button, Enter to submit and Escape to clear, as a form control.",
      "collapsible-section":
        "A titled section that folds: a header button with a chevron, subtitle and count, and the content below.",
      "filter-chips":
        "One-of-many filter buttons from data, as chips or tabs, with a count badge per option and arrow-key navigation.",
      "section-heading":
        "The heading row of a section: a real h2 to h4 named by its title alone (an optional count is read after it), with actions at the end.",
      "load-more":
        "The “Show more” button at the end of a paged list, with the remaining count, a loading state and a retry on error.",
      "tag-input":
        "Type tags as removable chips — Enter or a comma adds one, Backspace removes the last — as a form control.",
      table:
        "A dense data table defined by column templates, with captions and an empty state.",
      "data-table":
        "A data-driven table on top of Table: sortable columns, a global filter, pagination, row selection with checkboxes, a column visibility menu and loading and empty states.",
      carousel:
        "Slides in a scroll-snap track with no dependency: Previous and Next, optional dots, swipe and the arrow keys, looping, several slides per view and optional autoplay that pauses on hover and focus, following the WAI-ARIA Carousel pattern.",
      item: "A row of media, title, description and actions — for lists and settings.",
      "empty-state": "Explain an empty view and offer the next step.",
      graph:
        "An interactive network diagram on a canvas — force, cluster and layered layouts, pan and zoom, keyboard navigation and a node list.",
      "source-list":
        "A titled list of sources as chips or rows, with a show-more toggle. Or fold them into one chip of stacked marks and a count that opens the list.",
      "chart-legend":
        "Colour swatches and a chart legend whose items can toggle series on and off.",
      "stacked-bar":
        "One bar split into the parts of a whole, with an optional remainder track, a legend and a spoken summary.",
      stat: "Key figures in a description list — label, value, hint and trend, as cards, inset tiles or a plain inline row.",
      command:
        "A searchable command list and palette — a combobox input, keyboard-highlighted options, groups and built-in filtering.",
      tree: "Keyboard navigation for a tree of tree rows — arrow keys, expand and collapse, typeahead and one Tab stop, following the WAI-ARIA tree pattern.",
      "tree-row":
        "A file-tree row with indentation, expand toggle, selection and actions.",
      dialog:
        "Modal dialogs and alert dialogs with focus management, Escape and scrim dismissal.",
      sheet: "A modal panel docked to any edge of the window.",
      drawer:
        "A Sheet you can swipe away: a panel from the bottom or any edge with a drag handle, swipe to dismiss and optional snap points, keeping the Sheet's focus trap, Escape and scrim.",
      menu: "Dropdown menus with groups, labels, shortcuts, checkbox and radio items, and sub-menus.",
      "context-menu":
        "The menu family's items, submenus and keys, opened where they are asked for: a right click at the pointer, a long press at the finger, or the ContextMenu key and Shift+F10.",
      menubar:
        "A desktop-style bar of menus built from the menu family: one Tab stop, arrow keys between the menus and into their neighbours, and hover switching once a menu is open.",
      popover:
        "A non-modal panel anchored to its trigger, placed on any side, that takes focus and closes on Escape or a click outside.",
      "hover-card":
        "A preview card for a link, shown on hover or keyboard focus after a short delay and kept open while the pointer rests on the link or the card; non-modal, and a tap opens it on touch screens.",
      "row-menu":
        "The ellipsis dropdown for per-row actions, with outside-click and keyboard handling.",
      tooltip:
        "A hover and focus tooltip for icon-only controls, on any side, with an optional arrow.",
      toaster:
        "Stacked toast notifications with actions and dismissal — the app owns the queue.",
      "page-header":
        "A route's title block with eyebrow, title, description and actions.",
      "page-actions":
        "A document page's header actions: status, a primary control and an overflow menu.",
      "page-hero":
        "The opening block of a landing page: a headline, the title as a real heading, a description and call-to-action links, with media beside or below and a reversible side.",
      "page-section":
        "A section of a landing page: an icon, a headline, the title as a real heading, a description, a grid of features with icons and links, and media beside or below.",
      "pricing-plan":
        "The plans of a pricing page: a title with a badge, the price (struck through when a discount replaces it) with its billing, a feature list with check marks, a call to action and terms, one plan highlighted.",
      "page-footer":
        "The footer of a site: your brand, titled columns of links in a named navigation, and a bottom row with the copyright line and your own content, in a footer element.",
      "page-site-header":
        "The header of a site: a logo, the navigation and actions, with a menu button that opens the navigation in a sheet on narrow screens, in a header that can stick to the top.",
      chat: "The full chat anatomy: pane, thread, messages, composer, submit, suggestions and typing indicator. Attachments sit above the field as small cards you can remove.",
      terminal:
        "An agent conversation as a terminal: a monospace log where your lines stand out, quiet tool activity, a live status that says who is working and for how long, and a prompt.",
      "agent-chat":
        "The same agent conversation as a chat: your messages in accent bubbles, agents under their avatars, quiet tool activity, a live working status and a composer. Swaps with Terminal part for part. An agent's question with answer rows and number keys, and a folded “Thought for N seconds” row.",
      "chat-history":
        "Saved assistant conversations: filter by title, open one, group them by age in a sidebar, with loading, empty and error states.",
      message:
        "One entry of a thread: avatar, header, bubbles and footer, aligned start or end.",
      bubble:
        "The speech bubble of a message, in default, secondary, muted and ghost variants.",
      marker:
        "A status line in a thread such as “Thinking…” or “Searched 4 notes”.",
      markdown:
        "Render GitHub-flavoured markdown as prose, and edit it with a toolbar, live preview and split view. Mermaid blocks can be drawn as diagrams.",
      "audio-player":
        "A slim recording player with skip, progress, time and playback speed.",
      recording:
        "Record button, microphone toggle, level meter, status orb, elapsed timer, recording indicator and processing status for capture UIs.",
      "speaker-chip":
        "A speaker’s initials in a tone-coloured avatar plus their name, derived from one transcript speaker key.",
      transcript: "A turn-grouped, click-to-seek transcript.",
      "side-panel":
        "A panel docked beside the page, with a header, title, actions, a close button and a scrolling body.",
      "floating-bar":
        "The pill that floats over every app while recording is ready, live or processing, with a close button.",
      "live-transcript": "The caption log of a recording in progress.",
      timeline:
        "Lanes of blocks and a chapter ribbon on one time scale, with a playhead, chapters and legend.",
    },
  },
  guide: {
    title: "Guide",
    description:
      "Learn how to install, theme and use SurfaceOne in an Angular app.",
    pages: {
      introduction: {
        title: "Introduction",
        description:
          "What SurfaceOne is, what it is built on and how the packages fit together.",
        blocks: blocks([
          {
            p: "SurfaceOne is the design system behind IndexOne, extracted into packages any app can use. It is built on **shadcn/ui** conventions, ported to Angular through **spartan/ui** anatomy, and reads every value from design tokens.",
          },
          { h2: "Packages" },
          {
            list: [
              "`@surface-one/tokens` — framework-agnostic CSS: tokens, the six skins in light and dark, accents and latin-ext fonts.",
              "`@surface-one/angular` — the components. Every component family is its own entry point, such as `@surface-one/angular/button`.",
            ],
          },
          {
            p: "`@surface-one/vue` brings the same components to Vue 3 and Nuxt (with the `@surface-one/vue/nuxt` module), and `@surface-one/react` to React 19 and Next.js. They all share `@surface-one/tokens`, so a theme looks identical in every framework.",
          },
          {
            p: "`@surface-one/react-native` brings them to iOS and Android, with the same tokens resolved for React Native. See [React Native](/guide/react-native).",
          },
          { h2: "Built on spartan/ui, shadcn/ui and Nuxt UI" },
          {
            list: [
              "**spartan/ui** (ng-spartan) — the Angular anatomy: directive-first parts, input names and behaviour.",
              "**shadcn/ui** — the visual core: variants, sizes and the styles our skins are built on.",
              "**Nuxt UI** — the documentation: component categories, templates, the MCP server and agent skills.",
            ],
          },
          { h2: "Principles" },
          {
            list: [
              "**Tokens only.** Components consume `var(--token)`; a skin re-declares tokens and never forks a component.",
              "**Native first.** A button is a `<button>`, a select is a `<select>`. ARIA fills the gaps native HTML leaves.",
              "**Signals and zoneless.** Standalone components, OnPush, signal inputs, models and outputs.",
              "**Opaque islands on one pane of glass.** Content always sits on an opaque surface; only the app frame shows the painted backdrop, and nothing blurs — calm chrome with a restrained accent.",
            ],
          },
          { h2: "Naming" },
          {
            p: "Every element selector starts with `sone-` (`<sone-dialog>`, `<sone-switch>`) and every attribute directive with `sone` (`button[soneBtn]`, `[soneCard]`). TypeScript symbols start with `Sone`.",
          },
          {
            note: "Want to poke at every state of a component? The [Storybook](/storybook/) renders each one with live controls.",
          },
        ]),
      },
      installation: {
        title: "Installation",
        description:
          "Add SurfaceOne to an Angular 22 application in three steps.",
        blocks: blocks([
          { h2: "1. Install the packages" },
          { code: "install" },
          {
            p: "The markdown entry point also needs its optional peers (`marked`, `dompurify` and the `@codemirror/*` packages). Install them only if you import `@surface-one/angular/markdown`. Add `mermaid` only if you want [diagrams](/components/markdown).",
          },
          { h2: "2. Load the styles" },
          {
            p: "Add the tokens and the component stylesheet to the `styles` array of your build target, tokens first:",
          },
          { code: "angularJson" },
          {
            p: "Component styles are global on purpose: most parts are projected or portaled, where emulated encapsulation cannot reach.",
          },
          { h2: "3. Enable localization" },
          {
            p: "Components mark their built-in strings (such as “Close”) with `$localize`, so add the polyfill:",
          },
          { code: "localize" },
          { h2: "Use a component" },
          { code: "usage" },
          {
            p: "Next, pick a skin and colour mode on the [Theme](/theme) page.",
          },
        ]),
      },
      "react-native": {
        title: "React Native",
        description:
          "Use the SurfaceOne components in a React Native or Expo app, themed by the same tokens and skins.",
        blocks: blocks([
          {
            p: "`@surface-one/react-native` brings the components to iOS and Android. It uses the same `Sone*` names and the same props as the React package wherever they make sense on a phone, with the same roles, names and states for screen readers. React Native has no CSS, so every token is resolved ahead of time for each skin, colour mode and accent, and a provider hands the values to every component.",
          },
          { h2: "1. Install the packages" },
          { p: "In an Expo app (SDK 53 or newer):" },
          { code: "installExpo" },
          {
            p: "In a bare React Native app (0.78 or newer, with the New Architecture):",
          },
          { code: "installReactNative" },
          { h2: "2. Wrap the app in the provider" },
          { code: "reactNativeProvider" },
          {
            list: [
              "`skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` or `neumorphism`, imported from `@surface-one/react-native/skins`. Each skin is its own module, so the app only bundles the skins it uses.",
              "`colorMode` — `light`, `dark` or `system` (the default, which follows the device).",
              "`accent` — `blue`, `teal`, `green`, `orange` or `pink`; leave it out for the skin's own accent.",
              "`tokens` overrides single values, and `messages` translates the built-in strings.",
            ],
          },
          {
            p: "The provider is optional: without it the components render Minimalist, light, in English.",
          },
          { h2: "Tokens in your own views" },
          {
            p: "Every token keeps its CSS name in camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Colours are strings, lengths are numbers in dp, and shadows are `boxShadow` strings:",
          },
          { code: "reactNativeTokens" },
          { h2: "Fonts" },
          {
            p: "By default the components use the platform font. To use the skin's families, load them first and then set `fonts`:",
          },
          { code: "reactNativeFonts" },
          { h2: "What is different from the web" },
          {
            list: [
              "`onPress` replaces `onClick`, and `style` (merged last) replaces `className`.",
              "Pressed states replace hover states. The focus ring shows for keyboard focus.",
              "Dialogs and sheets are native modals: tapping the scrim or pressing the Android back button closes them.",
              "Text inherits from its component: a string inside a button or a badge becomes its label, and `SoneText` and `SoneIcon` take the surrounding colour and size.",
              "The device's reduce-motion setting stops spinners, skeletons and transitions.",
            ],
          },
          {
            note: "Forms, overlays, display and data components are covered. The web-only families (sidebar, menus, tooltips, tables, markdown, flow, the AI chat and the editor) are not. For `mermaid` blocks there is `SoneMermaidDiagram`.",
          },
        ]),
      },
      theming: {
        title: "Theming",
        description:
          "Switch skins, colour modes and accents with three attributes, and override any token.",
        blocks: blocks([
          { p: "Three attributes on `<html>` drive the whole system:" },
          {
            list: [
              "`data-skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` or `neumorphism`.",
              "`data-theme` — `light`, `dark` or `system` (no attribute also follows the system).",
              "`data-accent` — `blue`, `teal`, `green`, `orange` or `pink`; no attribute uses the skin's own accent.",
            ],
          },
          { code: "themeAttributes" },
          { h2: "Avoid a flash of the wrong theme" },
          {
            p: "Set the attributes before the first paint with a tiny inline script in `index.html`:",
          },
          { code: "themeScript" },
          { h2: "Override tokens" },
          {
            p: "Every visual decision is a custom property. Re-declare one under the same selector to change it everywhere:",
          },
          { code: "overrideTokens" },
          { p: "See every token, live, on the [Theme](/theme) page." },
        ]),
      },
      utilities: {
        title: "Utilities",
        description:
          "Global layout and text helper classes that ship with the component stylesheet.",
        blocks: blocks([
          {
            p: "`@surface-one/angular/styles.css` (and `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) include a few global helper classes, so an app does not rewrite the same flex boxes and text styles in every component. Every value is a token.",
          },
          { h2: "Layout" },
          {
            list: [
              "`.stack` — a flex column; gap `--space-3`.",
              "`.cluster` — a wrapping, vertically centred row of chips or buttons; gap `--space-2`.",
              "`.row` — a centred row that does not wrap; `.row-between` pushes its ends apart. Gap `--space-2`.",
              '`data-gap="1"` … `"8"` on any of them picks the `--space-1` … `--space-8` step.',
            ],
          },
          { code: "layoutUtilities" },
          { h2: "Text" },
          {
            list: [
              "`.text-hint` — a secondary line under a control or an empty state: secondary ink, `sm`, normal leading, no margin.",
              "`.text-caption` — small print: muted ink, `xs`.",
              "`.truncate` — one line cut with an ellipsis; `min-width: 0` lets it shrink inside a flex or grid track.",
              "`.list-reset` — a `<ul>` / `<ol>` without bullets, margin or padding.",
              "`.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` and `.sr-only` are there as well.",
            ],
          },
          { code: "textUtilities" },
          {
            note: "These are plain class names. If your app already uses `.row` or `.stack` for something else, the global rule applies there too — rename your own class or keep the properties it sets.",
          },
          { h2: "Style rules" },
          {
            p: "`@surface-one/stylelint-config` turns the tokens-only rule into a lint. It uses stylelint's core rules only, reads `.css`, `.scss` and the `<style>` blocks of `.vue` files, and every message names the token to use instead:",
          },
          {
            list: [
              "No raw colours — no hex, no named colours, no `rgb()` / `hsl()` / `oklch()`. Use a theme token such as `var(--text-primary)`, or `color-mix()` over tokens for a tint; `transparent` and `currentColor` stay allowed.",
              "No raw `px` in `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` or `letter-spacing`: use `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` and `--tracking-*`. `0` is fine, and structural sizes (`width`, `height`, `min-*`, `max-*`, `inset`) keep their pixels.",
              "`z-index` takes the `--z-*` ladder — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — or one step off a rung, `calc(var(--z-raised) + 1)`.",
              "The hairline is `var(--border-width-thin) solid`, never `1px solid`.",
              "`backdrop-filter` is only the skin's scrim: `blur(var(--scrim-blur))`.",
              "Durations come from `--transition`, `--transition-fast` and the `--duration-*` steps, never raw `ms` or `s`.",
            ],
          },
          { code: "stylelintInstall" },
          { code: "stylelintConfig" },
          {
            p: "Exempt only the files that define your own tokens. When a raw value is truly structural, silence that one line and say why — a disable without a reason, or one that silences nothing, is an error too:",
          },
          { code: "stylelintDisable" },
        ]),
      },
      fonts: {
        title: "Fonts",
        description:
          "Self-hosted variable fonts with latin and latin-ext subsets.",
        blocks: blocks([
          {
            p: "`@surface-one/tokens` bundles every font it references — Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk and Source Serif 4 — as self-hosted WOFF2 variable fonts. Nothing is loaded from a CDN.",
          },
          { h2: "latin-ext is mandatory" },
          {
            p: "Each family ships two files: **latin** and **latin-ext**. The latin subset alone has no ą, ć, ę, ł, ń, ś, ź, ż (or ő, ř, ș …), so the browser would draw those glyphs from a system face mid-word. A `unicode-range` split means a page downloads the latin-ext file only when it renders one of those characters.",
          },
          { code: "fontFace" },
          {
            p: "Chinese and Japanese text falls back to the platform's own CJK face through each font stack.",
          },
          { h2: "Adding a font" },
          {
            p: "A new family is accepted only with both subsets. Add the two WOFF2 files to `packages/tokens/fonts/` and a pair of `@font-face` rules to `fonts.css`.",
          },
        ]),
      },
      accessibility: {
        title: "Accessibility",
        description:
          "How SurfaceOne meets WCAG 2.2 AA and what your app still owns.",
        blocks: blocks([
          {
            p: "SurfaceOne targets **WCAG 2.2 level AA**. Components follow the WAI-ARIA Authoring Practices, and this documentation site is tested with axe-core on every page in light and dark mode.",
          },
          { h2: "What the components do" },
          {
            list: [
              'Use native elements first — `<button>`, `<select>`, `<input type="checkbox">` — so keyboard and screen-reader support come for free.',
              'Wire the ARIA patterns: disclosure (`aria-expanded`, `aria-controls`), radio groups with one tab stop and arrow keys, menus, dialogs that trap and restore focus, `role="progressbar"` with values.',
              "Show a visible focus ring on every interactive part (`--focus-ring`).",
              "Respect `prefers-reduced-motion` and keep text contrast at 4.5:1 or more in every skin.",
            ],
          },
          { h2: "What your app owns" },
          {
            list: [
              "Give every icon-only button an `aria-label`.",
              "Label every form control — use `soneFieldLabel` or a `<label for>`.",
              "Set `<html lang>` and a meaningful document title per route.",
              "Announce async results that matter, for example with the toaster or a live region.",
            ],
          },
        ]),
      },
      "design-rules": {
        title: "Design rules",
        description:
          "What a good screen built on SurfaceOne is: the rules IndexOne follows, for every app.",
        blocks: blocks([
          {
            p: "Tokens and components give every app the same parts. These rules say how to put them together, so a screen in any MonoOne app reads the same way. They come from IndexOne, and the Surface skin is built to make them easy to follow.",
          },
          { h2: "What every screen must do" },
          {
            list: [
              "**One question.** Write the screen's question in one sentence before building it. The biggest thing on the screen answers it.",
              "**Data first.** The first real object (a row, a note, an answer) starts in the top 30% of a 1440×900 window. Search, filters, tabs and titles share that space, and a control nobody needs right now goes behind a menu.",
              "**The main job is one click away.** Name it, and make it the only filled button on the screen.",
              "**Real words.** Use the words a person uses at work. Internal state never reaches the screen.",
              "**Real states.** Every screen has its empty, loading, error and no-permission states. A disabled control stays readable and says why it is disabled.",
            ],
          },
          { h2: "Patterns to avoid" },
          {
            list: [
              "**Uppercase tracked labels on every section.** Use sentence case, 12–14 px, grey. At most one uppercase label on a screen.",
              "**Engineering words** such as “Synced to sequence 12”. Say what the person gets: “Up to date”.",
              "**A sample company as a placeholder.** Put a label above the field; the placeholder only shows the format.",
              "**A row of equal outlined buttons with a destructive one among them.** One main action, the rest quieter. A destructive action goes last, on its own, and names its consequence.",
              "**A status pill next to a button of a different height.** One row with one control height: state on the left, action on the right.",
              "**A card inside a card inside a dialog.** A section is a title and one panel. No panel inside a panel.",
              "**An icon in a tinted square, or a saturated pill.** Use a plain 16 px grey icon or none; pills use a pale tint with dark text of the same hue.",
              "**The same status on every row.** Show a status only when it differs from normal or needs action.",
              "**Monospace for dates and durations.** Use the text face with tabular figures. Monospace is only for IDs, keys and code.",
              "**A name cut off to make room for its details.** The name wins; details move to a tooltip or a second line.",
              "**Coloured icons per kind of object.** One grey icon set. Colour only marks state or something that needs action.",
              "**Chrome before data.** See “Data first” above.",
              "**A heavy accent ring at rest.** A strong focus ring only for keyboard focus; a field's resting state stays quiet.",
              "**Long dashes in labels.** Keep labels short: “Your own engines”, not “Advanced — your own cloud engines”.",
            ],
          },
          { h2: "Settings" },
          {
            list: [
              "A view covers one area, and its name is the title.",
              "Each section is a title, one line of description and one panel of rows split by hairlines.",
              "One save model per view: every control saves itself, or one Save per panel. Never both.",
              "Show what a setting produces, for example where the text goes or which engine answers.",
              "Hide options that do not apply here.",
            ],
          },
          { h2: "Type, colour and surfaces" },
          {
            list: [
              "Titles are 18–24 px. Nothing is smaller than 11 px.",
              "Colour goes on data, state and the one main action, not on chrome.",
              "Each surface gets a border or a shadow, never both. Only what floats gets a shadow.",
              "No gradients, glass or glows on grounds, buttons, cards or text. The painted backdrop behind the window's glass is the one exception, and content never sits on it.",
              "Tables and lists use rules and alignment: no zebra rows or header bands, and numbers aligned right.",
              "Sample data looks real and adds up. No Acme, Lorem ipsum or John Doe.",
            ],
          },
          { h2: "Before a screen is shown" },
          {
            p: "Answer these in writing, looking at screenshots at 1440 and 1024 px:",
          },
          {
            list: [
              "Does the biggest thing answer the screen's question, and is it read first?",
              "Does every block share the screen's left and right edges? Is there a dead band or a stretched card?",
              "Is colour only on data, state and the main action?",
              "Are any words here internal or engineering words?",
              "Does any of the patterns to avoid appear on this screen?",
            ],
          },
          {
            p: "Fix the worst three and look again, three rounds at most.",
          },
          { h2: "Reference products" },
          {
            p: "Compare a screen against the product named for its kind of work. Take how they order, weigh and space things; do not copy their branding. SurfaceOne still supplies the tokens and components.",
          },
          {
            list: [
              "**Linear** — lists, rows, status, settings, keeping chrome quiet.",
              "**ClickUp** — workspace and space hierarchy, switching views of the same items.",
              "**Claude Desktop** — a conversation: thread, composer, sources, conversation list.",
              "**Codex desktop** — visible steps of work, long-running tasks, conversation list.",
            ],
          },
          {
            note: "These rules adapt the app-screen rules of Taste Skill (MIT, `github.com/Leonxlnx/taste-skill`). The values behind them — one 12 px radius, quiet rows, a single filled action — are the Surface skin's defaults; see [Theme](/theme).",
          },
        ]),
      },
      i18n: {
        title: "Internationalization",
        description: "Translate the built-in strings and support every script.",
        blocks: blocks([
          {
            p: "Components contain very little text of their own, and every built-in string (“Close”, “Show more”, “Downloading…”) is marked with `$localize`. Translate them with the standard Angular i18n workflow:",
          },
          { code: "extractI18n" },
          {
            p: "Plurals use ICU messages and follow the active locale's plural rules. Dates and durations are formatted with `Intl`.",
          },
          { h2: "Languages of this site" },
          {
            p: "This documentation is available in English, Polski, Español, Italiano, Français, Português, Deutsch, 简体中文 and 日本語 — the same languages as the IndexOne website.",
          },
        ]),
      },
      mcp: {
        title: "MCP server",
        description:
          "Give Claude Code, Codex, GitHub Copilot, Cursor and Windsurf direct access to the SurfaceOne docs, API and tokens.",
        blocks: blocks([
          {
            p: "`@surface-one/angular-mcp` is a Model Context Protocol server. Your AI assistant asks it for a component's exact API, a working example, its source and styles, the guides, the screen templates and the theme variables — instead of guessing. Everything is bundled with the package: it works offline and always matches your version.",
          },
          { h2: "Claude Code" },
          { code: "mcpClaude" },
          { h2: "Codex" },
          { code: "mcpCodex" },
          { p: "Or add it to `~/.codex/config.toml`:" },
          { code: "mcpCodexToml" },
          { h2: "VS Code with GitHub Copilot" },
          { p: "Add `.vscode/mcp.json` to your project:" },
          { code: "mcpVsCode" },
          { h2: "Cursor, Windsurf and Claude Desktop" },
          { code: "mcpJson" },
          { h2: "Tools" },
          {
            list: [
              "`list_components` — every component family with its entry point and selectors.",
              "`get_component_docs` — description, import, a working example and the full API. Accepts names, slugs, classes or selectors such as `soneBtn`.",
              "`get_component_source_code` and `get_component_source_styles` — the implementation.",
              "`get_docs` — guide pages and release notes.",
              "`get_theme_variables` — token values for every skin in light and dark mode.",
              "`list_templates` and `get_template` — complete screens to start from.",
            ],
          },
          { h2: "Try asking" },
          {
            list: [
              "“Build a settings page with SurfaceOne: a switch, a select and a save button.”",
              "“Show me the API of the SurfaceOne dialog.”",
              "“Which tokens does the Paper skin use in dark mode?”",
            ],
          },
          {
            note: "Pair the server with the [agent skills](/guide/skills): the skills tell your assistant how to work with SurfaceOne, the server gives it the facts.",
          },
        ]),
      },
      skills: {
        title: "Agent skills",
        description:
          "Install the SurfaceOne skills for Claude Code, OpenAI Codex and GitHub Copilot with one command.",
        blocks: blocks([
          {
            p: "Agent skills are folders with a `SKILL.md` that an assistant loads when a task needs them. Claude Code, Codex and GitHub Copilot share the format, so one package serves all three.",
          },
          {
            list: [
              "`surface-one-angular` — build screens with the components: setup, entry points, `sone-` selectors, tokens, overlays and forms, with the full component catalogue.",
              "`surface-one-theming` — skins, light, dark and system mode, accents, token overrides and latin-ext fonts.",
              "`surface-one-a11y-review` — a WCAG 2.2 AA checklist for SurfaceOne screens.",
            ],
          },
          { h2: "Install" },
          { code: "skillsAdd" },
          { h2: "Where they go" },
          {
            list: [
              "**Claude Code** — `.claude/skills/` (globally `~/.claude/skills/`).",
              "**Codex** — `.agents/skills/` (globally `~/.agents/skills/`).",
              "**GitHub Copilot** — `.agents/skills/` (globally `~/.copilot/skills/`).",
            ],
          },
          {
            p: "Run the command again with `--force` after upgrading SurfaceOne to refresh the skills.",
          },
          {
            note: "Add the [MCP server](/guide/mcp) too — the skills use its tools when it is available.",
          },
        ]),
      },
      contributing: {
        title: "Contributing",
        description:
          "Branches, Conventional Commits, pull requests and code owners.",
        blocks: blocks([
          { p: "SurfaceOne follows the same rules as IndexOne." },
          { h2: "Branches and commits" },
          {
            list: [
              "Branch names are `<type>/<kebab-slug>`, for example `feat/sone-calendar`.",
              "Commit headers and PR titles follow Conventional Commits: `<type>(<scope>): <subject>`, at most 100 characters, subject in lowercase.",
              "No attribution of any kind — no AI co-author trailers or “generated with” footers.",
            ],
          },
          { code: "commit" },
          { h2: "Pull requests" },
          {
            p: "The PR body is the repository template: one short line per real change, in plain English. Every PR needs the approval of a code owner.",
          },
          { h2: "Adding a component" },
          {
            list: [
              "Create `packages/angular/<name>/` with the component, `index.ts` and `ng-package.json`.",
              "Use the `sone-` selector prefix, OnPush, signal inputs and tokens only.",
              "Add `<name>.stories.ts` and register the component in the docs catalogue with a demo.",
            ],
          },
        ]),
      },
    },
  },
  theme: {
    title: "Theme",
    description:
      "Design tokens, skins, colour modes and accents of SurfaceOne — live.",
    lead: "Every value on this page is read from the live tokens. Change the controls and the whole site follows.",
    controls: "Theme controls",
    skin: "Skin",
    mode: "Mode",
    accent: "Accent",
    accentDefault: "Skin default",
    skins: {
      studio: "Studio",
      paper: "Paper",
      minimalist: "Minimalist",
      neumorphism: "Neumorphism",
      surface: "Surface",
      linen: "Linen",
    },
    accents: {
      blue: "Blue",
      teal: "Teal",
      green: "Green",
      orange: "Orange",
      pink: "Pink",
    },
    sections: {
      colors: "Colour roles",
      colorsLead:
        "Semantic colours. Components use these names, never a palette step.",
      chart: "Chart colours",
      chartLead:
        "Eight categorical colours for series, lanes and node kinds, a five-step sequential ramp and the positive / negative pair. Each keeps at least 3:1 on the card and page surfaces in every skin and mode.",
      palette: "Accent palettes",
      typography: "Typography",
      typographyLead: "The type ladder every skin shares.",
      radius: "Radius",
      spacing: "Spacing",
      shadows: "Shadows",
      tokens: "All tokens",
      tokensLead:
        "The token files of @surface-one/tokens and the custom properties each declares.",
    },
    sample: "The quick brown fox jumps over the lazy dog — Zażółć gęślą jaźń",
    reset: "Reset",
  },
  templates: {
    title: "Templates",
    description:
      "Ready-made screens composed from SurfaceOne components: dashboard, AI chat, settings, meeting notes, sign-in and sign-up, a validated form, messages, a two-sidebar workspace, a markdown editor, media, finances, a CRM, an online store, a sprint board, a workflow editor, documentation, a changelog and a landing page.",
    lead: "Full screens built only from the package. Copy them as a starting point.",
    view: "View template",
    back: "All templates",
    vueMissing: "No Vue version of this template yet.",
    reactMissing: "No React version of this template yet.",
    viewport: "Viewport",
    devices: {
      desktop: "Desktop",
      tablet: "Tablet",
      phone: "Phone",
    },
    items: {
      dashboard: {
        title: "Dashboard",
        description:
          "A sidebar app shell with a page header, stats cards and a data table.",
      },
      chat: {
        title: "AI Chat",
        description:
          "An assistant thread with messages, markers, suggestions and a composer.",
      },
      settings: {
        title: "Settings",
        description:
          "Grouped preferences with fields, switches, choice cards and a secret.",
      },
      notes: {
        title: "Meeting notes",
        description:
          "A recording with an audio player, transcript and rendered notes.",
      },
      login: {
        title: "Login",
        description:
          "A sign-in card with Google, Apple and GitHub buttons, an email and password form, validation and a remember-me option.",
      },
      signup: {
        title: "Sign up",
        description:
          "A split-screen registration with SSO, a password strength meter, live password rules and terms.",
      },
      form: {
        title: "Form validation",
        description:
          "A long multi-section form with reactive validation, cross-field rules and an error summary that links to each field.",
      },
      messages: {
        title: "Messages",
        description:
          "A direct-messages inbox with a searchable conversation list, message bubbles, a typing indicator and a composer.",
      },
      workspace: {
        title: "Two sidebars",
        description:
          "A task workspace with a collapsible navigation sidebar on the left and a details sidebar on the right.",
      },
      editor: {
        title: "Markdown editor",
        description:
          "A document editor with a file list, a formatting toolbar, write, split and preview modes and autosave.",
      },
      media: {
        title: "Media",
        description:
          "A recording studio with a record control, a recording library, an audio player, a chapter timeline and a live transcript.",
      },
      finances: {
        title: "Finances",
        description:
          "A finances overview with a period switch, key figures, a cash-flow chart, spending by category, budgets, accounts and a transactions table.",
      },
      crm: {
        title: "CRM",
        description:
          "A sales CRM with a deals pipeline board, a list view, pipeline stats and a deal detail panel with an activity log.",
      },
      ecommerce: {
        title: "E-commerce",
        description:
          "An online store with category filters, a product grid with ratings and a wishlist, a product quick view and a cart with quantities, a promo code and an order summary.",
      },
      board: {
        title: "Board",
        description:
          "A Jira-style sprint board with swimlanes, issue cards showing type, priority, story points and assignee, quick filters, drag and drop and an issue detail panel.",
      },
      workflow: {
        title: "Workflow",
        description:
          "A workflow automation editor: a node canvas with triggers, conditions and actions, a drawing dock you can move to any edge, a minimap, an inspector and a test run.",
      },
      documentation: {
        title: "Documentation",
        description:
          "A documentation page with grouped navigation and search, readable prose with a code sample, a callout and a steps list, previous / next links and an “On this page” outline that follows your scroll.",
      },
      changelog: {
        title: "Changelog",
        description:
          "Product release notes on a single timeline: a version and date beside each release, a short summary and Added / Improved / Fixed lists, a filter by type, a subscribe button and a sticky list of versions on the left to jump straight to any release.",
      },
      landing: {
        title: "Landing page",
        description:
          "A product landing page built from the page blocks: a site header with a mobile menu, a hero with a preview card, a features section, pricing plans and a footer with link columns.",
      },
    },
  },
  changelog: {
    title: "Changelog",
    description:
      "Every SurfaceOne release, newest first: new components, fixes and breaking changes, with the date each version shipped.",
    eyebrow: "Changelog",
    heading: "What's new in SurfaceOne",
    lead: "Every release of the design system, newest first. The tokens, the Angular components, the MCP server and the skills share one version.",
    npm: "Install from npm",
    github: "All releases on GitHub",
    latest: "Latest",
    englishNote: "Release notes are published in English.",
    versions: "Versions",
    show: "Show changes",
    all: "All",
    features: "Features",
    fixes: "Fixes",
    docs: "Docs",
    breaking: "Breaking changes",
    empty: "No releases with this kind of change.",
  },
  notFound: {
    title: "Page not found",
    description: "The page you are looking for does not exist.",
    back: "Back to home",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> };

export type Messages = Widen<typeof en>;
