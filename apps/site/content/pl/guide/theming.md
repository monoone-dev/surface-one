---
title: "Motywy"
description: "Przełączaj skórki, tryby kolorów i akcenty za pomocą trzech atrybutów i nadpisuj dowolne tokeny."
order: 4
---

Trzy atrybuty elementu `<html>` sterują całym systemem:

- `data-skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` lub `neumorphism`.
- `data-theme` — `light`, `dark` lub `system` (brak atrybutu również oznacza ustawienie systemowe).
- `data-accent` — `blue`, `teal`, `green`, `orange` lub `pink`; bez atrybutu używany jest akcent skórki.

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## Unikaj mignięcia niewłaściwego motywu

Ustaw atrybuty przed pierwszym renderowaniem za pomocą małego skryptu wbudowanego w `index.html`:

```html
<script>
  try {
    const s = JSON.parse(localStorage.getItem("theme") ?? "{}");
    const r = document.documentElement;
    r.dataset.skin = s.skin ?? "surface";
    if (s.mode) r.dataset.theme = s.mode;
    if (s.accent) r.dataset.accent = s.accent;
  } catch {}
</script>
```

## Nadpisywanie tokenów

Każda decyzja wizualna to właściwość niestandardowa. Zadeklaruj ją ponownie pod tym samym selektorem, aby zmienić ją wszędzie:

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

Wszystkie tokeny na żywo znajdziesz na stronie [Motyw](/theme).
