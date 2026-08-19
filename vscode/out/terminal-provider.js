"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.RektyTerminalProvider = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class RektyTerminalProvider {
    constructor(context) {
        this.context = context;
    }
    provideTerminalProfile(token) {
        const config = vscode.workspace.getConfiguration('rekty-ai-agent');
        const executablePath = config.get('executablePath', '');
        // Find executable
        const exePath = this.findExecutableSync(executablePath);
        if (!exePath) {
            // Return undefined to show error message
            vscode.window.showErrorMessage('REKTY AI Agent executable not found. Please install it or configure the path in settings.');
            return undefined;
        }
        return {
            options: {
                shellPath: exePath,
                shellArgs: [],
                env: {
                    ...process.env,
                    REKTY_MODE: 'vscode'
                }
            }
        };
    }
    findExecutableSync(configPath) {
        // Check configured path first
        if (configPath) {
            const resolved = path.isAbsolute(configPath)
                ? configPath
                : path.join(vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || '', configPath);
            if (fs.existsSync(resolved)) {
                return resolved;
            }
        }
        // Check common locations
        const commonPaths = [
            // Windows
            path.join(process.env.LOCALAPPDATA || '', 'Programs', 'rekty-ai-agent', 'rekty-ai-agent.exe'),
            path.join(process.env.APPDATA || '', 'rekty-ai-agent', 'rekty-ai-agent.exe'),
            // macOS
            '/usr/local/bin/rekty-ai-agent',
            '/opt/homebrew/bin/rekty-ai-agent',
            // Linux
            '/usr/local/bin/rekty-ai-agent',
            '/usr/bin/rekty-ai-agent',
            // In current workspace
            path.join(vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || '', 'cli', 'bin', 'freebuff.exe'),
            path.join(vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || '', 'cli', 'bin', 'rekty-ai-agent'),
        ];
        for (const p of commonPaths) {
            if (fs.existsSync(p)) {
                return p;
            }
        }
        return null;
    }
}
exports.RektyTerminalProvider = RektyTerminalProvider;
//# sourceMappingURL=terminal-provider.js.map