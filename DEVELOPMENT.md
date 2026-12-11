# Development

Requires Node.js 22+, npm, and VS Code 1.85+. Builds and watch startup fetch the JavaScript tokens from Brand’s `main` branch on GitHub.

## Commands

```sh
npm ci                   # Install development dependencies from the repository root
npm run build            # Fetch the latest Brand tokens and rebuild the theme
npm run watch            # Fetch the latest Brand tokens and watch for local changes
npm run dev:link         # Register Ectoplasm Dev
npm run install:local    # Package and install the production extension
```

## Live Theme Development

1. Run `npm run dev:link`, reload the VS Code window, and select **Ectoplasm Dev**.
2. Run `npm run watch` and keep it running while you edit.
3. Save changes and inspect the theme. Use files in `examples/` to check syntax highlighting.

## Production Testing

1. Run `npm run install:local` with the VS Code `code` command on your PATH.
2. Reload the window, select **Ectoplasm**, and inspect the affected UI or syntax.
3. To test glow, follow the [README glow steps](README.md#optional-glow). Verify that selected syntax, matching brackets, the active indent guide, and the cursor glow when enabled and that the effects clear after disabling and restarting.
