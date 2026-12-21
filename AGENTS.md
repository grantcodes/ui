# @grantcodes/ui Monorepo

Monorepo for UI packages using pnpm workspaces and Turbo.

## Packages & Apps

- `@grantcodes/ui` - Light-DOM web components built with Elena - [See AGENTS.md](packages/ui/AGENTS.md)
- `@grantcodes/style-dictionary` - Design tokens and theming - [See AGENTS.md](packages/style-dictionary/AGENTS.md)
- `@grantcodes/astro` - Astro integration (includes reusable Astro content blocks) - [See AGENTS.md](packages/astro/AGENTS.md)
- `@grantcodes/astro-og-images` - Standalone OpenGraph image integration - [See AGENTS.md](packages/astro-og-images/AGENTS.md)
- `@grantcodes/logger` - Framework-neutral pino logger for OpenObserve via Vector - [See AGENTS.md](packages/logger/AGENTS.md)
- `@grantcodes/astro-starter` - Personal website - [See AGENTS.md](apps/astro/AGENTS.md)

## Commands

```bash
# Development
pnpm dev:ui              # Start Storybook for UI
pnpm dev:astro           # Start Astro dev server
pnpm dev:astro:ui       # Start Astro with UI watch for hot reload
pnpm dev:style-dictionary  # Watch style-dictionary builds

# Build
pnpm build:style-dictionary  # Build tokens
pnpm build:ui               # Build UI package

# Testing
pnpm test:ui
pnpm test:style-dictionary
```

## Architecture

- `@grantcodes/ui` depends on `@grantcodes/style-dictionary` as a regular dependency
- Theme CSS files use package imports (`@grantcodes/style-dictionary/grantcodes/css`) for both monorepo development and published usage
- Style dictionary outputs CSS, JS, and JSON formats for each theme (grantcodes, wireframe, todomap)

## Release Process

- Do not manually update package version numbers in `package.json` files.
- Versions are managed by the release process.
- Release-please creates releases only from user-facing conventional commits: use `feat(<scope>):` for new shipped behavior and `fix(<scope>):` for shipped corrections.
- `chore:`, `docs:`, and `test:` commits do not trigger a release. Split releasable product changes from maintenance work, or give the user-facing change its own `feat:`/`fix:` commit.

## Git Guidelines

- **Never commit `.planning/`** — it is listed in `.gitignore` and must not be tracked. If it appears in `git status`, use `git rm -r --cached .planning` to remove it from the index. Do not stage it under any circumstances.

## Agent Guidance

- Read [AGENT_LESSONS.md](AGENT_LESSONS.md) before non-trivial work in an area you have not touched, and the `AGENTS.md` of the unit you are changing (structure, what does not belong there, where to look next).
- `packages/ui/AGENTS.md` owns the component contract and the library's terminology; use its terms and not the banned synonyms.
- Visual changes to blocks, page stories, or component defaults follow `skills/grantcodes-design-taste/`; when a change alters what that skill recommends (a new variant, a removed tell), update it in the same change.
- Changes to public components, content blocks, tokens, or integration behaviour must update `skills/grantcodes-design-system/` in the same change. Run `pnpm --filter @grantcodes/ui cem` then `pnpm test:skills` to check coverage against the CEM and Astro block exports.
