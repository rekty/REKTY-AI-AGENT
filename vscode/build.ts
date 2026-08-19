#!/usr/bin/env bun

import { execSync } from 'child_process'
import { mkdirSync, existsSync } from 'fs'
import { join } from 'path'

const VSCODE_DIR = import.meta.dir

console.log('🔨 Building REKTY AI Agent VS Code Extension...')

// Ensure out directory exists
const outDir = join(VSCODE_DIR, 'out')
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true })
}

// Build TypeScript using bun
console.log('📝 Compiling TypeScript...')
try {
  execSync('bun x tsc --outDir out', {
    cwd: VSCODE_DIR,
    stdio: 'inherit'
  })
  console.log('✅ TypeScript compiled successfully')
} catch (error) {
  console.error('❌ TypeScript compilation failed')
  process.exit(1)
}

console.log('')
console.log('✅ Build complete!')
console.log('')
console.log('To package extension:')
console.log('  cd vscode')
console.log('  npx @vscode/vsce package')
console.log('')
console.log('To install:')
console.log('  code --install-extension rekty-ai-agent-*.vsix')
