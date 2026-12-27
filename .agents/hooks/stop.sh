#!/usr/bin/env bash
if pnpm run format:fix && pnpm run ci; then
  echo "all checks pass"
else
  exit 2
fi
