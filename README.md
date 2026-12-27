# cli-starter

![CI Build](https://github.com/coryrylan/cli-starter/actions/workflows/pull-request.yml/badge.svg)

Build cross-platform, standalone CLI binaries with Bun and TypeScript. The compiled binaries include the runtime, so users don't need Bun or Node.js to run them. Bun is required to develop and build the CLI.

This repository is a pnpm workspaces monorepo for the `cli-starter` package and supporting docs. Its example executable is `mycli`; search for `mycli` to rename the command and platform binaries for your project.

## Packages

- [`projects/cli`](./projects/cli) — `cli-starter` package (command: `mycli`).
- [`projects/docs`](./projects/docs) — documentation site placeholder.

## Common commands

```bash
mise install          # install pinned Node.js, pnpm, and Bun versions
pnpm install --frozen-lockfile
pnpm run ci           # format + static analysis + package CI
pnpm run format       # check formatting with Oxfmt
pnpm run format:fix   # format files with Oxfmt
```

See per-package `README.md` files for package-specific commands and details.

## License

MIT
