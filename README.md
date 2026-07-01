# Python Inline Eval

Evaluate Python expressions directly within your editor and replace the selections with the calculated results. Designed for speed, math operations, and native multi-cursor support.

## Features

* **In-Place Replacement:** Replaces your selected Python expression with its evaluated result instantly.
* **Native Multi-Cursor Support:** Select multiple independent equations across your file. The extension gathers all selections, evaluates them in a single, atomic Python execution (to minimize latency), and replaces each cursor's text concurrently.
* **Math Ready:** The standard Python `math` module is implicitly imported (`from math import *`), so functions like `sin()`, `sqrt()`, and constants like `pi` are available right out of the box.

## Installation

This extension is not currently published in an extension marketplace, so install it by building a VSIX package from source. You will need Git, Node.js/npm, and Python 3.

### Visual Studio Code

Clone the repository, install Microsoft's VSIX packaging tool, build the package, and install it with the VS Code command-line interface:

```sh
git clone https://github.com/SandSnip3r/vscode-python-inline-eval.git
cd vscode-python-inline-eval
npm install --global @vscode/vsce
vsce package
code --install-extension ./python-inline-eval-1.0.0.vsix
```

If the extension version has changed, use the `.vsix` filename printed by `vsce package` in the final command.

You can also install the generated package from the VS Code interface: open the Extensions view, open its **More Actions (`...`)** menu, select **Install from VSIX...**, and choose the generated `.vsix` file.

### Other VS Code-based editors

Many VS Code-based editors can install a local `.vsix` file. Build the package with the same steps above, then look for an **Install from VSIX...** action in that editor's Extensions view. If the editor provides a compatible command-line interface, you can instead replace `code` in the install command with that editor's launcher. Exact support and menu names vary by editor; this extension requires VS Code API version 1.80 or newer.

## Usage

1. Highlight one or more valid Python expressions in your editor.
2. Press **`Ctrl+Shift+E`** (or **`Cmd+Shift+E`** on macOS).
3. The selections will be replaced with their evaluated results.

### Examples

**Before:**
```text
The buffer size should be 2**10 bytes.
Calculate the curve: sin(pi/2)
Scale factor: 100 // 3
```

*Select `2**10`, `sin(pi/2)`, and `100 // 3`, then press `Ctrl+Shift+E`.*

**After:**
```text
The buffer size should be 1024 bytes.
Calculate the curve: 1.0
Scale factor: 33
```

## Requirements

* **Python 3:** You must have `python3` installed and available in your system's PATH.
* **Remote/WSL:** If you are using WSL or a remote server, the extension runs on the remote host and will use the Linux environment's `python3` binary.

## Extension Settings

This extension currently contributes the following keybinding:

* `extension.pythonEval`: Triggers the evaluation (Default: `Ctrl+Shift+E` / `Cmd+Shift+E`)

## Known Limitations

* Code is evaluated using Python's built-in `eval()`. Ensure you are only running this on text you trust.
* This is a stateless evaluation. Variables defined in one evaluation are not persisted to the next.

## License

[MIT](LICENSE)
