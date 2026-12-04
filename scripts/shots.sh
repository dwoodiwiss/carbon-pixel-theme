#!/usr/bin/env bash
# Build Storybook, then record local screenshots for stories matching $1 (all if empty).
set -euo pipefail
npx sass --no-source-map src/styles/index.scss /tmp/cdsp-check.css 2>&1 | grep -v -i deprecat | grep -i error && exit 1 || true
if grep -nE '::(before|after)[^,{]*:not\(' /tmp/cdsp-check.css; then echo "pseudo-element before :not()"; exit 1; fi
npm run build:storybook >/tmp/cdsp-sb.log 2>&1 || { tail -20 /tmp/cdsp-sb.log; exit 1; }
SNAPSHOTS=local STORY_FILTER="${1:-}" npx playwright test --update-snapshots --reporter=dot 2>&1 | tail -3
