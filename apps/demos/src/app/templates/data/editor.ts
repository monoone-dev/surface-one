// The mock data of the editor template, shared by its Angular (editor.template.ts), Vue
// (vue/editor.vue) and React (react/editor.tsx) screens. Framework-free on purpose:
// scripts/build-template-sources.mjs inlines it into the source each "Code" tab shows.

export interface Doc {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly edited: string;
}

export const DOCS: readonly Doc[] = [
  {
    id: "start",
    title: "Start here",
    edited: "just now",
    body: `Click anywhere and write. The text looks finished **while you type it**, and the markup only shows under the caret.

## Try it

- [x] Open this note
- [ ] Tick this task with a click
- [ ] Press Enter here, then Tab to indent
- [ ] Select a word and press \`⌘B\` or \`Ctrl+B\`

> [!TIP] Start a line with one of these and a space
> \`#\` heading, \`-\` list, \`1.\` numbered list, \`- [ ]\` task, \`>\` quote

## Tables

Click a cell to edit it. **Tab** moves on and adds a row at the end, **Escape** shows the source.

| Feature | Owner | Status |
| --- | --- | ---: |
| Live editing | Ada | done |
| Code colours | Leo | ==in review== |

## Code

Change the language after the fence and the colours follow.

\`\`\`ts
export async function retry<T>(task: () => Promise<T>, times = 3): Promise<T> {
  try {
    return await task();
  } catch (error) {
    if (times <= 1) throw error; // give up
    return retry(task, times - 1);
  }
}
\`\`\`

\`\`\`python
def total(prices: list[float]) -> float:
    return round(sum(prices), 2)
\`\`\`

## Lists

1. First, with a [link](https://example.com) and ~~old text~~
2. Second
   - Nested once
     - And once more

> A quote keeps its bar
> on every line.

> [!WARNING]
> Callouts come as note, tip, important, warning and caution.

---

Then add a note of your own with the button in the sidebar.`,
  },
  {
    id: "release",
    title: "Harbor release notes",
    edited: "2 min ago",
    body: `## What's new in Harbor 2.4

Harbor now imports meetings from **every calendar** you connect, and the search finds words inside transcripts.

### Highlights

- Calendar sync for Google and Outlook
- Search inside transcripts, with \`speaker:\` filters
- Faster exports — up to *3× quicker* for long meetings

### Before you upgrade

1. Back up your workspace from **Settings → Data**
2. Ask admins to re-approve the calendar scopes
3. Read the [migration guide](https://example.com/guide)

- [x] Draft the notes
- [ ] Legal review
- [ ] Publish on Oct 18

> Questions? Reply in the #harbor-launch channel.`,
  },
  {
    id: "rfc",
    title: "RFC: transcript search",
    edited: "Yesterday",
    body: `## Problem

Search only matches meeting titles, so people cannot find what was *said*.

## Proposal

Index transcript segments and rank them by recency and speaker.`,
  },
  {
    id: "retro",
    title: "Sprint 41 retro",
    edited: "Mon",
    body: `## Went well

- Billing dry run caught two bugs early

## To improve

- Freeze dates need a calendar reminder`,
  },
];

/** How the note is shown: edited in place, as its markdown, or only read. */
export type DocView = "live" | "source" | "read";

export const VIEWS: readonly {
  readonly value: DocView;
  readonly label: string;
}[] = [
  { value: "live", label: "Live" },
  { value: "source", label: "Source" },
  { value: "read", label: "Read" },
];
