import { NgComponentOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  type Type,
  computed,
  input,
} from "@angular/core";

import { templateName } from "../templates/registry";

/** One template, full screen. */
@Component({
  selector: "docs-template-page",
  imports: [NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 class="sr-only">{{ name() }}</h1>
    <ng-container *ngComponentOutlet="template()" />
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
      background: var(--surface-base);
    }
  `,
})
export default class TemplatePage {
  readonly slug = input.required<string>();
  readonly template = input<Type<unknown> | null>(null);

  protected readonly name = computed(() => templateName(this.slug()));
}
