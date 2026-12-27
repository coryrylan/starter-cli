import config from '@coryrylan/tools/oxfmt';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...config,
  ignorePatterns: [
    'projects/**/dist',
    'projects/**/.wireit',
    'projects/**/.coverage',
    'projects/**/CHANGELOG.md',
    'pnpm-lock.yaml',
    '*.bun-build'
  ]
});
