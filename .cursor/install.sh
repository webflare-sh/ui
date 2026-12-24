#!/usr/bin/env bash
set -euo pipefail

# Idempotent bootstrap for the @webflare/ui Bun workspace.
# Safe to run repeatedly and against cached/partial state.

cd "$(dirname "$0")/.."

# 1. Install Bun (the repo's package manager + build tool) if missing.
export BUN_INSTALL="$HOME/.bun"
export PATH="$BUN_INSTALL/bin:$PATH"
if ! command -v bun >/dev/null 2>&1; then
  version="$(sed -nE 's/.*"packageManager": "bun@([0-9]+\.[0-9]+\.[0-9]+)".*/\1/p' package.json)"
  curl -fsSL https://bun.sh/install | bash -s -- "bun-v${version:?Missing Bun version in package.json}"
fi

# Expose bun/bunx on the system PATH so every phase (install, start,
# terminals) and interactive shell can find it regardless of shell profile.
if command -v sudo >/dev/null 2>&1 && sudo -n true 2>/dev/null; then
  sudo ln -sf "$BUN_INSTALL/bin/bun" /usr/local/bin/bun
  sudo ln -sf "$BUN_INSTALL/bin/bunx" /usr/local/bin/bunx
fi

# 2. Install workspace dependencies from the committed lockfile.
bun install --frozen-lockfile

# 3. Build the package, then prepare Nuxt types and Panda code for the
#    playground. It loads the module source directly and leaves dist intact.
NUXT_TELEMETRY_DISABLED=1 bun run dev:nuxt:prepare
