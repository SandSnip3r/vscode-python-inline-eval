const vscode = require('vscode');
const { execFileSync } = require('child_process');

function activate(context) {
    let disposable = vscode.commands.registerCommand('extension.pythonEval', function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const document = editor.document;
        const selections = editor.selections;

        // 1. Extract text from all active cursors
        const texts = selections.map(sel => document.getText(sel));
        if (texts.every(t => !t.trim())) return;

        // 2. Python script to evaluate a JSON array of expressions
        // The math module is imported so things like sqrt() or pi are available natively.
        const pythonScript = `
import sys, json, math
from math import *

try:
    exprs = json.loads(sys.stdin.read())
    results = [str(eval(e)) if e.strip() else "" for e in exprs]
    print(json.dumps(results))
except Exception as e:
    print(json.dumps({"error": str(e)}))
`;

        try {
            // 3. Execute Python once for all cursors (minimizing process spawn latency)
            const inputJson = JSON.stringify(texts);
            const stdout = execFileSync('python3', ['-c', pythonScript], {
                input: inputJson,
                encoding: 'utf-8'
            });

            const results = JSON.parse(stdout);

            if (results.error) {
                vscode.window.showErrorMessage("Python Eval Error: " + results.error);
                return;
            }

            // 4. Apply all replacements concurrently
            editor.edit(editBuilder => {
                selections.forEach((selection, index) => {
                    if (texts[index].trim() && results[index] !== undefined) {
                        editBuilder.replace(selection, results[index]);
                    }
                });
            });

        } catch (err) {
            vscode.window.showErrorMessage("Execution failed: " + err.message);
        }
    });

    context.subscriptions.push(disposable);
}

exports.activate = activate;