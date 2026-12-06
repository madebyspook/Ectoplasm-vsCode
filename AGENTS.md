# Ectoplasm VS Code

A dark VS Code theme within the Made by Spook ecosystem, with optional neon glow effects.

## Architecture

- `src/palette.js` — Brand colors, local syntax colors, and glow color utilities.
- `src/workbench.js` — Workbench and editor UI colors.
- `src/syntax.js` — TextMate and semantic syntax highlighting.
- `syntaxes/sql-punctuation.tmLanguage.json` — SQL punctuation grammar injection.
- `src/glow.js` — Glow script generation.
- `runtime/` — Glow commands, update detection, and workbench patching.
- `scripts/build.mjs` — Theme JSON and glow script generation.

## Design

- Preserve near-black, blue-tinted backgrounds, electric-blue accents, and selective neon glow.
- Reuse existing palette tokens and helpers.
- Maintain a clear visual hierarchy and consistent syntax highlighting across languages.
- Preserve distinctions between syntax categories and avoid overly broad token scopes.

## Development

- Preserve the separate, glow-free Ectoplasm Dev theme and its VS Code `_watch` workflow.
- Build and watch startup fetch Brand’s standalone JavaScript export from `main` into `.generated/`.
- Keep generated files out of Git. Include the theme, SQL grammar, and glow assets in the VSIX, and exclude development files.
- Version references: `package.json`, `package-lock.json`.
- See [DEVELOPMENT.md](DEVELOPMENT.md) for manual setup and testing.

## Glow

- Keep glow optional, limited to macOS desktop VS Code, and independent of the standard theme.
- Preserve explicit enable and disable commands, patch cleanup, and theme-specific scoping.
- Preserve selective syntax glow using foreground-color matching and the existing cursor glow.
- Never inject glow automatically or modify VS Code installation files outside the approved workflow.
- Do not introduce additional integrity or security workarounds without explicit approval.

## Validation

- Use `npm run build` for generation and `npm run check` for validation. Avoid redundant builds.
- Verify VSIX contents when changing extension distribution.
- Leave final visual verification to the user.
- Do not introduce automated test infrastructure unless requested.
