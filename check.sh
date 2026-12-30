#!/usr/bin/env bash
# All checks of this repo. The job repo-ci on duc-server runs them for every new commit and writes the result into the
# pull request. There are no GitHub Actions.
set -euo pipefail
cd "$(dirname "$0")"
export NEXT_TELEMETRY_DISABLED=1
npm ci --no-audit --no-fund
npm run lint
npm run build   # also type-checks
echo "all checks passed"
