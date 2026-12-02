#!/usr/bin/env bash
# The repo's checks. Exit 0 only when the branch is fit to review.
#
# The gate runs this script from the main checkout with the job's worktree as
# the working directory. Keep it fast, deterministic and non-interactive: no
# watch modes, no prompts, nothing that rewrites files.
#
# INSTALL.md replaces the line below with this project's real commands, e.g.:
#
#   npm ci --prefer-offline
#   npm run lint
#   npm run typecheck
#   npm test -- --run
#   npm run build
set -euo pipefail

# A fresh worktree has no node_modules. There is no lockfile (.npmrc sets package-lock=false).
npm install --no-audit --no-fund

npm run lint

# `npm run build` also runs docgen, which rewrites README.md. The gate must not
# rewrite files, so run the build steps directly. Equivalent to `npm run build`
# minus docgen.
npx rimraf ./dist
npx tsc
npx rollup -c rollup.config.mjs

# The tests run against dist/, so they come after the build.
npm test

# Native verification (xcodebuild, Gradle) is not run here. CI runs it on PRs.
