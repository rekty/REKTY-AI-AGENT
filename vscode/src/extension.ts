import * as vscode from 'vscode'
import * as path from 'path'
import * as fs from 'fs'
import { RektyTerminalProvider } from './terminal-provider'

let outputChannel: vscode.OutputChannel

export function activate(context: vscode.ExtensionContext) {
  console.log('REKTY AI Agent is now active!')

  outputChannel = vscode.window.createOutputChannel('REKTY AI Agent')
  outputChannel.appendLine('REKTY AI Agent activated')

  // Register terminal profile provider
  const terminalProvider = new RektyTerminalProvider(context)
  const profileProvider = vscode.window.registerTerminalProfileProvider(
    'rekty-ai-agent',
    terminalProvider
  )

  // Register start command
  const startCommand = vscode.commands.registerCommand(
    'rekty-ai-agent.start',
    async () => {
      await startRektyAgent(context)
    }
  )

  // Register new session command
  const newSessionCommand = vscode.commands.registerCommand(
    'rekty-ai-agent.newSession',
    async () => {
      await startRektyAgent(context, true)
    }
  )

  context.subscriptions.push(profileProvider, startCommand, newSessionCommand, outputChannel)
}

async function startRektyAgent(context: vscode.ExtensionContext, forceNew = false) {
  const config = vscode.workspace.getConfiguration('rekty-ai-agent')
  const executablePath = config.get<string>('executablePath', '')

  // Find REKTY AI Agent executable
  const exePath = await findExecutable(executablePath)

  if (!exePath) {
    const choice = await vscode.window.showErrorMessage(
      'REKTY AI Agent executable not found. Would you like to install it?',
      'Install Instructions',
      'Cancel'
    )

    if (choice === 'Install Instructions') {
      vscode.window.showInformationMessage(
        'Install REKTY AI Agent: npm install -g rekty-ai-agent'
      )
    }
    return
  }

  // Create terminal with REKTY AI Agent
  const terminal = vscode.window.createTerminal({
    name: 'REKTY AI Agent',
    shellPath: exePath,
    shellArgs: forceNew ? ['--new'] : [],
    env: {
      ...process.env,
      REKTY_MODE: 'vscode'
    }
  })

  terminal.show()

  outputChannel.appendLine(`Started REKTY AI Agent from: ${exePath}`)
}

async function findExecutable(configPath: string): Promise<string | null> {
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

  // Try to find in PATH
  try {
    const { execSync } = require('child_process')
    const which = process.platform === 'win32' ? 'where' : 'which'
    const result = execSync(`${which} rekty-ai-agent 2>nul || ${which} freebuff 2>nul`, {
      encoding: 'utf8',
      timeout: 5000
    }).trim()
    if (result && fs.existsSync(result.split('\n')[0])) {
      return result.split('\n')[0]
    }
  } catch {
    // Ignore errors
  }

  return null
}

export function deactivate() {
  outputChannel?.dispose()
}
