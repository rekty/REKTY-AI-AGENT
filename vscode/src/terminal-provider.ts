import * as vscode from 'vscode'
import * as path from 'path'
import * as fs from 'fs'

export class RektyTerminalProvider implements vscode.TerminalProfileProvider {
  private context: vscode.ExtensionContext

  constructor(context: vscode.ExtensionContext) {
    this.context = context
  }

  provideTerminalProfile(
    token: vscode.CancellationToken
  ): vscode.ProviderResult<vscode.TerminalProfile> {
    const config = vscode.workspace.getConfiguration('rekty-ai-agent')
    const executablePath = config.get<string>('executablePath', '')

    // Find executable
    const exePath = this.findExecutableSync(executablePath)

    if (!exePath) {
      // Return undefined to show error message
      vscode.window.showErrorMessage(
        'REKTY AI Agent executable not found. Please install it or configure the path in settings.'
      )
      return undefined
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
    }
  }

  private findExecutableSync(configPath: string): string | null {
    // Check configured path first
    if (configPath) {
      const resolved = path.isAbsolute(configPath)
        ? configPath
        : path.join(vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || '', configPath)

      if (fs.existsSync(resolved)) {
        return resolved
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
    ]

    for (const p of commonPaths) {
      if (fs.existsSync(p)) {
        return p
      }
    }

    return null
  }
}
