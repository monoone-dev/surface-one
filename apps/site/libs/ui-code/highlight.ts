import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import json from "highlight.js/lib/languages/json";
import scss from "highlight.js/lib/languages/scss";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";

hljs.registerLanguage("bash", bash);
hljs.registerLanguage("css", css);
hljs.registerLanguage("json", json);
hljs.registerLanguage("scss", scss);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("javascript", typescript);
hljs.registerLanguage("xml", xml);

const ALIASES: Record<string, string> = {
  ts: "typescript",
  tsx: "typescript",
  js: "typescript",
  html: "xml",
  angular: "xml",
  vue: "xml",
  sh: "bash",
  shell: "bash",
  jsonc: "json",
  toml: "bash",
};

export function highlight(code: string, lang: string): string | null {
  const language = ALIASES[lang] ?? lang;
  if (!hljs.getLanguage(language)) return null;
  return hljs.highlight(code, { language, ignoreIllegals: true }).value;
}
