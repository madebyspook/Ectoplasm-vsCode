const vscode = require('vscode');
const fs = require('node:fs/promises');
const path = require('node:path');
const { setGlow } = require('./workbench.cjs');

function activate(context) {
  let busy = false;

  async function toggle(enabled) {
    if (busy) return;

    if (process.platform !== 'darwin' || vscode.env.uiKind !== vscode.UIKind.Desktop) {
      vscode.window.showErrorMessage('Ectoplasm glow supports macOS desktop VS Code only.');
      return;
    }

    busy = true;

    try {
      if (enabled) {
        const answer = await vscode.window.showWarningMessage(
          'Enable Ectoplasm glow by modifying this VS Code installation?',
          {
            modal: true,
            detail: 'Glow modifies VS Code workbench files and may trigger an unsupported installation warning. Disable glow before uninstalling Ectoplasm.',
          },
          'Enable Glow',
        );

        if (answer !== 'Enable Glow') return;
      }

      const script = enabled
        ? await fs.readFile(path.join(context.extensionPath, 'glow', 'ectoplasm-glow.js'), 'utf8')
        : undefined;

      await setGlow(vscode.env.appRoot, enabled, script);

      vscode.window.showInformationMessage(
        `Ectoplasm glow ${enabled ? 'enabled' : 'disabled'}. Fully quit and reopen VS Code.`,
      );
    } catch (error) {
      vscode.window.showErrorMessage(`Ectoplasm glow: ${error.message}`);
    } finally {
      busy = false;
    }
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('ectoplasm.enableGlow', () => toggle(true)),
    vscode.commands.registerCommand('ectoplasm.disableGlow', () => toggle(false)),
  );
}

module.exports = { activate };