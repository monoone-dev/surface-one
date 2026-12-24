import { NgComponentOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  type Type,
  computed,
  input,
} from "@angular/core";
import { RouterLink } from "@angular/router";

import { CATALOG } from "../catalog/catalog";

/** One component demo, live. The browser tests in e2e/ drive it. */
@Component({
  selector: "docs-demo-page",
  imports: [NgComponentOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "page" },
  template: `
    <h1>{{ name() }}</h1>
    <h2 id="demo-title">Demo</h2>
    <section id="panel-preview" class="demo-frame" aria-labelledby="demo-title">
      <ng-container *ngComponentOutlet="demo()" />
    </section>
    <!-- After the demo, so Tab out of its last control has a next stop on the page. -->
    <p><a routerLink="/">All demos</a></p>
  `,
})
export default class DemoPage {
  readonly slug = input.required<string>();
  /** Resolved by the route, so the prerendered HTML already contains the demo. */
  readonly demo = input<Type<unknown> | null>(null);

  protected readonly name = computed(
    () => CATALOG.find((e) => e.slug === this.slug())?.name ?? this.slug(),
  );
}
