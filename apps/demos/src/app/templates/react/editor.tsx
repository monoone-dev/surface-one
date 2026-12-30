"use client";

import { useEffect, useRef, useState } from "react";
import {
  SoneButton,
  SoneIcon,
  SoneMarkdownEditor,
  SoneSegmented,
} from "@surface-one/react";

import { type Doc, type DocView, DOCS, VIEWS } from "../data/editor";

// The shared stylesheet (../styles/editor.css), prefixed with .tpl-editor.
import { css } from "../styles/scoped/editor.generated";

export default function EditorTemplate() {
  const [docs, setDocs] = useState<readonly Doc[]>(DOCS);
  const [activeId, setActiveId] = useState(DOCS[0].id);
  const [view, setView] = useState<DocView>("live");
  const [saving, setSaving] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = docs.find((d) => d.id === activeId)!;
  const words = active.body.split(/\s+/).filter((w) => /\w/.test(w)).length;
  const readingTime = Math.max(1, Math.round(words / 200));
  const saveText = saving ? "Saving…" : `Saved · ${active.edited}`;

  useEffect(
    () => () => {
      if (saveTimer.current !== null) clearTimeout(saveTimer.current);
    },
    [],
  );

  function create(): void {
    const id = `doc-${docs.length + 1}`;
    setDocs([{ id, title: "", body: "", edited: "just now" }, ...docs]);
    setActiveId(id);
    setView("live");
  }

  function patch(change: Partial<Doc>): void {
    setDocs((all) =>
      all.map((d) =>
        d.id === activeId ? { ...d, ...change, edited: "just now" } : d,
      ),
    );
    // A debounced autosave: a real app sends the draft to its API here.
    setSaving(true);
    if (saveTimer.current !== null) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveTimer.current = null;
      setSaving(false);
    }, 700);
  }

  return (
    <div className="editor-app tpl-editor">
      <style>{css}</style>
      <nav className="docs" aria-label="Notes">
        <div className="docs-head">
          <h2>Notes</h2>
          <SoneButton
            variant="ghost"
            size="icon-sm"
            type="button"
            aria-label="New note"
            onClick={create}
          >
            <SoneIcon icon="note-add" />
          </SoneButton>
        </div>
        <ul>
          {docs.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                className="doc"
                aria-current={activeId === d.id ? "true" : undefined}
                onClick={() => setActiveId(d.id)}
              >
                <SoneIcon icon="document" size="sm" />
                <span className="doc-text">
                  <span className="doc-title">{d.title || "Untitled"}</span>
                  <span className="doc-meta">{d.edited}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section className="doc-pane" aria-label="Note">
        <div className="doc-bar">
          <span className="doc-status" role="status">
            {saveText}
          </span>
          <span>
            {words} words · {readingTime} min read
          </span>
          <SoneSegmented
            value={view}
            onValueChange={(v) => setView(v as DocView)}
            size="sm"
            ariaLabel="View"
            options={VIEWS}
          />
        </div>

        <div className="doc-page">
          <label className="sr-only" htmlFor="editor-title">
            Title
          </label>
          <input
            id="editor-title"
            className="title"
            type="text"
            placeholder="Untitled"
            value={active.title}
            onChange={(e) => patch({ title: e.target.value })}
          />
          {/* The key gives every note an editor, and so an undo history, of its own. */}
          <SoneMarkdownEditor
            key={activeId}
            className="editor"
            appearance="bare"
            ariaLabel="Note text"
            placeholder="Write, or start a line with # or -"
            toolbar={view === "read" ? "none" : "full"}
            toolbarPlacement="dock"
            live={view !== "source"}
            mode={view === "read" ? "preview" : "edit"}
            tabs={false}
            focusFrame={false}
            value={active.body}
            onValueChange={(body) => patch({ body })}
          />
        </div>
      </section>
    </div>
  );
}
