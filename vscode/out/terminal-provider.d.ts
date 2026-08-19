import * as vscode from 'vscode';
export declare class RektyTerminalProvider implements vscode.TerminalProfileProvider {
    private context;
    constructor(context: vscode.ExtensionContext);
    provideTerminalProfile(token: vscode.CancellationToken): vscode.ProviderResult<vscode.TerminalProfile>;
    private findExecutableSync;
}
//# sourceMappingURL=terminal-provider.d.ts.map