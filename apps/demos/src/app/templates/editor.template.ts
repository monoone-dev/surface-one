import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from "@angular/core";
import { SoneButtonDirective } from "@surface-one/angular/button";
import { SoneIconComponent } from "@surface-one/angular/icon";
import { SoneMarkdownEditorComponent } from "@surface-one/angular/markdown";
import { SoneSegmentedComponent } from "@surface-one/angular/segmented";

import { type Doc, type DocView, DOCS, VIEWS } from "./data/editor";

@Component({
  selector: "docs-editor-template",
  imports: [
    SoneButtonDirective,
    SoneIconComponent,
    SoneMarkdownEditorComponent,
    SoneSegmentedComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="editor-app">
      <nav class="docs" aria-label="Notes">
        <div class="docs-head">
          <h2>Notes</h2>
          <button
            soneBtn
            variant="ghost"
            size="icon-sm"
            type="button"
            aria-label="New note"
            (click)="create()"
          >
            <sone-icon icon="note-add" />
          </button>
        </div>
        <ul>
          @for (d of docs(); track d.id) {
            <li>
              <button
                type="button"
                class="doc"
                [attr.aria-current]="activeId() === d.id ? 'true' : null"
                (click)="activeId.set(d.id)"
              >
                <sone-icon icon="document" size="sm" />
                <span class="doc-text">
                  <span class="doc-title">{{ d.title || "Untitled" }}</span>
                  <span class="doc-meta">{{ d.edited }}</span>
                </span>
              </button>
            </li>
          }
        </ul>
      </nav>

      <section class="doc-pane" aria-label="Note">
        <div class="doc-bar">
          <span class="doc-status" role="status">{{ saveText() }}</span>
          <span>{{ words() }} words · {{ readingTime() }} min read</span>
          <sone-segmented
            size="sm"
            ariaLabel="View"
            [options]="views"
            [value]="view()"
            (valueChange)="view.set($any($event))"
          />
        </div>

        <div class="doc-page">
          <label class="sr-only" for="editor-title">Title</label>
          <input
            id="editor-title"
            class="title"
            type="text"
            placeholder="Untitled"
            [value]="active().title"
            (input)="patch({ title: $any($event.target).value })"
          />
          <!-- The loop gives every note an editor, and so an undo history, of its own. -->
          @for (id of [activeId()]; track id) {
            <sone-markdown-editor
              class="editor"
              appearance="bare"
              ariaLabel="Note text"
              placeholder="Write, or start a line with # or -"
              [toolbar]="view() === 'read' ? 'none' : 'full'"
              toolbarPlacement="dock"
              [live]="view() !== 'source'"
              [mode]="view() === 'read' ? 'preview' : 'edit'"
              [tabs]="false"
              [focusFrame]="false"
              [value]="active().body"
              (valueChange)="patch({ body: $event })"
            />
          }
        </div>
      </section>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  styleUrl: "./styles/editor.css",
})
export default class Template {
  private saveTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly views = VIEWS;
  protected readonly docs = signal<readonly Doc[]>(DOCS);
  protected readonly activeId = signal(DOCS[0].id);
  protected readonly view = signal<DocView>("live");
  protected readonly saving = signal(false);

  protected readonly active = computed(() =>
    this.docs().find((d) => d.id === this.activeId())!,
  );
  protected readonly words = computed(
    () =>
      this.active()
        .body.split(/\s+/)
        .filter((w) => /\w/.test(w)).length,
  );
  protected readonly readingTime = computed(() =>
    Math.max(1, Math.round(this.words() / 200)),
  );
  protected readonly saveText = computed(() =>
    this.saving() ? "Saving…" : `Saved · ${this.active().edited}`,
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.saveTimer !== null) clearTimeout(this.saveTimer);
    });
  }

  protected create(): void {
    const id = `doc-${this.docs().length + 1}`;
    this.docs.update((all) => [
      { id, title: "", body: "", edited: "just now" },
      ...all,
    ]);
    this.activeId.set(id);
    this.view.set("live");
  }

  protected patch(change: Partial<Doc>): void {
    const id = this.activeId();
    this.docs.update((all) =>
      all.map((d) =>
        d.id === id ? { ...d, ...change, edited: "just now" } : d,
      ),
    );
    // A debounced autosave: a real app sends the draft to its API here.
    this.saving.set(true);
    if (this.saveTimer !== null) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      this.saving.set(false);
    }, 700);
  }
}
