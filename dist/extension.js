// SpASM VS Code Extension
// Creado por: Martin Alejandro Oviedo
// Actualizado por: Asistente IA (OpenCode) alias El teclas :P
const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('SpASM extension is now active');

    const diagnosticCollection = vscode.languages.createDiagnosticCollection('spasm');
    context.subscriptions.push(diagnosticCollection);

    // Check syntax command
    const checkSyntaxDisposable = vscode.commands.registerCommand('spasm-vscode.checkSyntax', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No hay archivo abierto');
            return;
        }

        const document = editor.document;
        if (document.languageId !== 'spasm') {
            vscode.window.showErrorMessage('Este comando solo funciona en archivos SpASM');
            return;
        }

        const diagnostics = lintSpasm(document);
        if (!vscode.workspace.getConfiguration('spasm-vscode').get('enableLinting', true)) {
            return;
        }
        diagnosticCollection.set(document.uri, diagnostics);

        if (diagnostics.length === 0) {
            vscode.window.showInformationMessage('¡Sintaxis correcta!');
        } else {
            const errors = diagnostics.length;
            vscode.window.showErrorMessage(`Se encontraron ${errors} error(es) de sintaxis`);
        }
    });

    context.subscriptions.push(checkSyntaxDisposable);

    // Real-time linting
    const lintDisposable = vscode.workspace.onDidChangeTextDocument((event) => {
        if (event.document.languageId === 'spasm') {
            if (!vscode.workspace.getConfiguration('spasm-vscode').get('enableLinting', true)) {
                return;
            }
            const diagnostics = lintSpasm(event.document);
            diagnosticCollection.set(event.document.uri, diagnostics);
        }
    });

    context.subscriptions.push(lintDisposable);

    // Initial diagnostics for open documents
    vscode.workspace.textDocuments.forEach((doc) => {
        if (doc.languageId === 'spasm' && vscode.workspace.getConfiguration('spasm-vscode').get('enableLinting', true)) {
            const diagnostics = lintSpasm(doc);
            diagnosticCollection.set(doc.uri, diagnostics);
        }
    });

    context.subscriptions.push(diagnosticCollection);
}

/**
 * @param {vscode.TextDocument} document
 * @returns {vscode.Diagnostic[]}
 */
function lintSpasm(document) {
    const diagnostics = [];
    const text = document.getText();
    const config = vscode.workspace.getConfiguration('spasm-vscode');

    // Check for omninum usage in AOT mode
    if (config.get('checkOmninumAOT', true)) {
        const omninumPattern = /\b(PI|E|PHI|TAU|I|INF|NINF|NULL|NNUL|OMEGA|EPS)\b/;
        const lines = text.split('\n');
        
        let isAOT = false;
        lines.forEach((line) => {
            if (line.match(/\bprograma\s+/)) {
                isAOT = true;
            }
        });

        if (isAOT) {
            lines.forEach((line, index) => {
                const omninumMatch = line.match(omninumPattern);
                if (omninumMatch) {
                    const diagnostic = new vscode.Diagnostic(
                        new vscode.Range(
                            new vscode.Position(index, line.indexOf(omninumMatch[0])),
                            new vscode.Position(index, line.indexOf(omninumMatch[0]) + omninumMatch[0].length)
                        ),
                        "Uso de omninum '" + omninumMatch[0] + "' no es compatible con AOT. El compilador lo rechazará.",
                        vscode.DiagnosticSeverity.Warning
                    );
                    diagnostic.code = 'omninum-aot';
                    diagnostic.source = 'spasm-lint';
                    diagnostics.push(diagnostic);
                }
            });
        }
    }

    // Check for dialect mismatch (having both 'programa' and 'end;')
    const hasPrograma = /\bprograma\s+/.test(text);
    const hasEnd = /\bend;/.test(text);

    if (hasPrograma && hasEnd) {
        const range = new vscode.Range(
            new vscode.Position(0, 0),
            new vscode.Position(0, 10)
        );
        const diagnostic = new vscode.Diagnostic(
            range,
            'Posible confusión de dialectos: encontraste tanto "programa" (AOT) como "end;" (intérprete). Verifica que uses el dialecto correcto.',
            vscode.DiagnosticSeverity.Warning
        );
        diagnostic.code = 'dialect-conflict';
        diagnostic.source = 'spasm-lint';
        diagnostics.push(diagnostic);
    }

    // Check for simple syntax issues
    checkCommonErrors(text, document, diagnostics);

    return diagnostics;
}

/**
 * @param {string} text
 * @param {vscode.TextDocument} document
 * @param {vscode.Diagnostic[]} diagnostics
 */
function checkCommonErrors(text, document, diagnostics) {
    const lines = text.split('\n');
    const keywords = ['programa', 'main', 'func', 'if', 'else', 'while', 'for', 'spawn', 'select', 'case', 'default', 'const', 'var', 'let'];

    lines.forEach((line, index) => {
        const trimmed = line.trim();
        
        // Skip empty lines, comments, block comments
        if (trimmed.length === 0 || trimmed.startsWith('//') || trimmed.startsWith('/*')) {
            return;
        }

        // Check for missing semicolon (simple heuristic)
        const isKeywordLine = keywords.some(kw => trimmed.match(new RegExp('\\b' + kw.replace('\\b', '') + '\\b')));
        const startsWithKeyword = keywords.some(kw => trimmed.startsWith(kw));
        const endsWithBlock = trimmed.endsWith('{') || trimmed.endsWith('}') || trimmed.endsWith(',');
        const isAssignment = trimmed.match(/^(\w+)\s*=/);
        const isPrint = trimmed.startsWith('print');
        const isEnd = trimmed === 'end;';

        if (!endsWithBlock && !trimmed.endsWith(';') && !isKeywordLine && !isAssignment && !isPrint && !isEnd) {
            // Might be missing semicolon
            const diagnostic = new vscode.Diagnostic(
                new vscode.Range(
                    new vscode.Position(index, 0),
                    new vscode.Position(index, trimmed.length)
                ),
                'Posible falta de punto y coma o estructura incompleto',
                vscode.DiagnosticSeverity.Information
            );
            diagnostic.code = 'missing-semicolon';
            diagnostic.source = 'spasm-lint';
            diagnostics.push(diagnostic);
        }

        // Check for "end;" before func (anti-pattern in interpreter)
        if (trimmed === 'end;') {
            const remainingCode = lines.slice(index + 1).join('\n');
            if (/\bfunc\s+\w+\s*\(/.test(remainingCode)) {
                const diagnostic = new vscode.Diagnostic(
                    new vscode.Range(
                        new vscode.Position(index, 0),
                        new vscode.Position(index, trimmed.length)
                    ),
                    'Error: "end;" antes de una definición de función. En el intérprete, "end;" debe ir al final del archivo.',
                    vscode.DiagnosticSeverity.Error
                );
                diagnostic.code = 'end-before-func';
                diagnostic.source = 'spasm-lint';
                diagnostics.push(diagnostic);
            }
        }
    });
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};