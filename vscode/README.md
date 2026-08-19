# REKTY AI Agent - VS Code Extension

AI-powered coding assistant for VS Code terminal.

## Features

- 🚀 **Terminal Integration** - Launch REKTY AI Agent directly from VS Code
- 🎨 **GitHub Dark Blue Theme** - Beautiful dark theme matching GitHub
- 🤖 **DeepSeek V4 Flash** - Fast AI model for coding assistance
- 📁 **Workspace Aware** - Automatically uses your current workspace

## Installation

### From VSIX

1. Build the extension:
   ```bash
   cd vscode
   bun install
   bun run build
   ```

2. Install the VSIX:
   ```bash
   code --install-extension rekty-ai-agent-*.vsix
   ```

### From Source

1. Clone the repository
2. Open the `vscode` folder in VS Code
3. Press `F5` to launch the Extension Development Host

## Usage

### Via Command Palette

1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on macOS)
2. Type "REKTY AI Agent"
3. Select "REKTY AI Agent: Start"

### Via Terminal Profile

1. Open the terminal dropdown
2. Select "REKTY AI Agent"

### Via Keyboard Shortcut

- `Ctrl+Shift+`` - New terminal (select REKTY AI Agent profile)

## Configuration

Open Settings (`Ctrl+,`) and search for "REKTY AI Agent":

| Setting | Description | Default |
|---------|-------------|---------|
| `rekty-ai-agent.executablePath` | Path to REKTY AI Agent executable | (auto-detect) |
| `rekty-ai-agent.defaultModel` | Default model to use | `opencode/deepseek-v4-flash` |

## Development

```bash
# Install dependencies
cd vscode
bun install

# Build extension
bun run build

# Watch mode (auto-rebuild)
bun run watch

# Package for distribution
npx vsce package
```

## Requirements

- VS Code 1.85.0 or higher
- REKTY AI Agent installed (`npm install -g rekty-ai-agent`)

## License

Apache-2.0
