import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink } from "@angular/router";

import { CATALOG } from "../catalog/catalog";
import { TEMPLATE_SLUGS, templateName } from "../templates/registry";

/** Links to every demo and template: this app is a workbench, not the documentation. */
@Component({
  selector: "docs-index-page",
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "page" },
  template: `
    <h1>SurfaceOne demos</h1>
    <h2>Components</h2>
    <ul>
      @for (entry of components; track entry.slug) {
        <li>
          <a [routerLink]="['/components', entry.slug]">{{ entry.name }}</a>
        </li>
      }
    </ul>
    <h2>Templates</h2>
    <ul>
      @for (template of templates; track template.slug) {
        <li>
          <a [routerLink]="['/templates', template.slug]">{{
            template.name
          }}</a>
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      columns: 12rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: inline-block;
      padding-block: var(--space-1);
    }
  `,
})
export default class IndexPage {
  protected readonly components = CATALOG;
  protected readonly templates = TEMPLATE_SLUGS.map((slug) => ({
    slug,
    name: templateName(slug),
  }));
}
