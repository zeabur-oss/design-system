#!/usr/bin/env bash
# The format checks, the same list for the pre-commit hook and scripts/ci/check.sh.
set -euo pipefail
cd "$(dirname "$0")/../.."

nixfmt --check flake.nix
if [[ -d node_modules ]]; then
  bun run fmt:check
else
  echo "fmt.sh: node_modules is missing, skipping the bun format check (run bun ci)" >&2
fi
