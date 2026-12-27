# AGENTS.md

This file provides guidance to coding agents working in this repository.

## Project Overview

pnpm workspaces monorepo. Packages live under `projects/`.

- `projects/cli/` — `cli-starter` CLI app (example command: `mycli`). See [`projects/cli/AGENTS.md`](./projects/cli/AGENTS.md) for package-specific guidance.
- `projects/docs/` — `@cli-starter/docs` placeholder for a future documentation site.

## Tooling split

- **Root**: Oxfmt with `@coryrylan/tools/oxfmt`, commitlint, husky, semantic-release config, [knip](https://knip.dev) (monorepo-aware via `knip.config.js` `workspaces`), monorepo orchestration via wireit. Catalog dev deps shared via `pnpm-workspace.yaml`.
- **Per-package**: ESLint, TypeScript, bunfig, source code, build outputs, install scripts. Each package has its own wireit graph.
- `mise.toml`: Toolchain versions for Node.js, pnpm, and Bun.

## Common commands (run at root)

```bash
mise exec -- pnpm install          # install deps for all workspaces
mise exec -- pnpm run ci           # format + static checks + per-package ci
mise exec -- pnpm run format       # check formatting with Oxfmt
mise exec -- pnpm run format:fix   # format files with Oxfmt
mise exec -- pnpm run lint:knip    # knip across all workspaces (unused files / deps / exports)
mise exec -- pnpm run release      # semantic-release per package (CI only)
```

To run package-scoped scripts from root use `pnpm --filter <name> run <script>`, e.g. `pnpm --filter cli-starter run build`.

## Releases

- Single root `release.config.js` reads CWD's `package.json` to scope releases. Per-package `release.config.js` is a 1-line re-export.
- Currently only `cli-starter` (`projects/cli`) is wired into the release pipeline. `@cli-starter/docs` is intentionally not released.
- Tag format: `<package-name>-v<version>` (e.g. `cli-starter-v1.2.3`).
- Scope-gated: only commits with the package's scope trigger that package's release. `cli-starter` uses scope `cli`.

## Commit Conventions

Enforced by commitlint (`@commitlint/config-conventional`):

- **Types**: `chore`, `feat`, `fix`
- **Scopes**: `ci`, `cli`, `docs`
- Subject: lower-case, no trailing period, max 100 chars

## Catalog dependencies

Shared dev deps (`@types/bun`, `@eslint/js`, `eslint`, `typescript`, `typescript-eslint`) are declared once at the root under `catalog` in `pnpm-workspace.yaml` with **exact** versions and referenced as `"catalog:"` in package `devDependencies`. New catalog entries must use exact versions (no `^`/`~`).
