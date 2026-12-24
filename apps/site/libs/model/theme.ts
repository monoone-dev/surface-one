export const SKINS = [
  "surface",
  "linen",
  "studio",
  "paper",
  "minimalist",
  "neumorphism",
] as const;
export const MODES = ["system", "light", "dark"] as const;
export const ACCENTS = [
  "default",
  "blue",
  "teal",
  "green",
  "orange",
  "pink",
] as const;

export type Skin = (typeof SKINS)[number];
export type Mode = (typeof MODES)[number];
export type Accent = (typeof ACCENTS)[number];

export interface Theme {
  skin: Skin;
  mode: Mode;
  accent: Accent;
}

export const DEFAULT_THEME: Theme = {
  skin: "minimalist",
  mode: "system",
  accent: "blue",
};
export const THEME_KEY = "sone-docs-look";

export const THEME_SCRIPT = `try{var t=JSON.parse(localStorage.getItem("${THEME_KEY}")||"{}")}catch(e){t={}}var r=document.documentElement,a=t.accent||"${DEFAULT_THEME.accent}";r.setAttribute("data-skin",t.skin||"${DEFAULT_THEME.skin}");if(t.mode==="light"||t.mode==="dark")r.setAttribute("data-theme",t.mode);if(a!=="default")r.setAttribute("data-accent",a)`;

export const applyTheme = (
  root: HTMLElement,
  { skin, mode, accent }: Theme,
) => {
  root.setAttribute("data-skin", skin);

  if (mode === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", mode);

  if (accent === "default") root.removeAttribute("data-accent");
  else root.setAttribute("data-accent", accent);
};

export const themeMarkup = ({ skin, mode, accent }: Theme) =>
  [
    `<html data-skin="${skin}"`,
    mode === "system" ? "" : ` data-theme="${mode}"`,
    accent === "default" ? "" : ` data-accent="${accent}"`,
    ">",
  ].join("");
