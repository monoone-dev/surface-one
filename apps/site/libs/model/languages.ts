export const LANGUAGES = [
  { code: "en", tag: "en-US", name: "English" },
  { code: "pl", tag: "pl-PL", name: "Polski" },
  { code: "es", tag: "es-ES", name: "Español" },
  { code: "it", tag: "it-IT", name: "Italiano" },
  { code: "fr", tag: "fr-FR", name: "Français" },
  { code: "pt", tag: "pt-BR", name: "Português" },
  { code: "de", tag: "de-DE", name: "Deutsch" },
  { code: "zh", tag: "zh-CN", name: "简体中文" },
  { code: "ja", tag: "ja-JP", name: "日本語" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];
