"use strict";
const { Plugin, Theme, Style } = require("@opencode/plugin/gui");
const codeGutterStyle = `
:root[data-theme="codex-theme:codex"][data-color-scheme="light"] [data-component="file"] { --v2-text-text-faint: #666666; }
:root[data-theme="codex-theme:codex"][data-color-scheme="dark"] [data-component="file"] { --v2-text-text-faint: #777777; }
`;
const theme = {
  "name": "Codex",
  "id": "codex",
  "light": {
    "palette": {
      "neutral": "#ffffff",
      "ink": "#1a1c1f",
      "primary": "#339cff",
      "accent": "#339cff",
      "success": "#00a240",
      "warning": "#ffc300",
      "error": "#e02e2a",
      "info": "#339cff",
      "diffAdd": "#00a240",
      "diffDelete": "#e02e2a"
    },
    "overrides": {
      "syntax-comment": "#666666",
      "syntax-keyword": "#D53538",
      "syntax-string": "#008809",
      "syntax-primitive": "#751ED9",
      "syntax-variable": "#BD5800",
      "syntax-property": "#BD5800",
      "syntax-type": "#751ED9",
      "syntax-constant": "#0071EA",
      "syntax-operator": "#1a1c1f",
      "syntax-punctuation": "#1a1c1f",
      "syntax-object": "#BD5800",
      "markdown-heading": "#0d0d0d",
      "markdown-link": "#0169cc",
      "markdown-link-text": "#0169cc",
      "markdown-code": "#008809",
      "markdown-text": "#0d0d0d",
      "markdown-code-block": "#0d0d0d",
      "syntax-regexp": "#001BCB",
      "text-base": "#0d0d0d",
      "text-strong": "#0d0d0d",
      "text-stronger": "#1a1c1f",
      "text-weak": "#666666",
      "background-base": "#ffffff"
    },
    "v2Overrides": {
      "v2-background-bg-base": "#ffffff",
      "v2-background-bg-deep": "#f9f9f9",
      "v2-background-bg-layer-01": "#f4f4f4",
      "v2-text-text-accent": "#0169cc",
      "v2-text-text-accent-hover": "#0169cc",
      "v2-border-border-base": "#e5e5e5",
      "v2-text-text-code-path": "#0169cc"
    }
  },
  "dark": {
    "palette": {
      "neutral": "#181818",
      "ink": "#dfdfdf",
      "primary": "#339cff",
      "accent": "#339cff",
      "success": "#40c977",
      "warning": "#ffd240",
      "error": "#ff6764",
      "info": "#339cff",
      "diffAdd": "#40c977",
      "diffDelete": "#ff6764"
    },
    "overrides": {
      "syntax-comment": "#999999",
      "syntax-keyword": "#F67576",
      "syntax-string": "#85df7b",
      "syntax-primitive": "#B06DFF",
      "syntax-variable": "#FA994C",
      "syntax-property": "#FA994C",
      "syntax-type": "#B06DFF",
      "syntax-constant": "#6DCBF4",
      "syntax-operator": "#dfdfdf",
      "syntax-punctuation": "#dfdfdf",
      "syntax-object": "#FA994C",
      "markdown-heading": "#fcfcfc",
      "markdown-link": "#339cff",
      "markdown-link-text": "#339cff",
      "markdown-code": "#85df7b",
      "markdown-text": "#fcfcfc",
      "markdown-code-block": "#fcfcfc",
      "syntax-regexp": "#3D8DFF",
      "text-base": "#fcfcfc",
      "text-strong": "#fcfcfc",
      "text-stronger": "#dfdfdf",
      "text-weak": "#999999",
      "background-base": "#111111",
      "text-interactive-base": "#339cff"
    },
    "v2Overrides": {
      "v2-background-bg-base": "#181818",
      "v2-background-bg-deep": "#202020",
      "v2-background-bg-layer-01": "#252525",
      "v2-text-text-accent": "#339cff",
      "v2-text-text-accent-hover": "#339cff",
      "v2-border-border-base": "#383838",
      "v2-text-text-code-path": "#339cff"
    }
  }
};
exports.default = Plugin.define({ setup(ctx) { ctx.add(Theme, theme); ctx.add(Style, codeGutterStyle); } });
