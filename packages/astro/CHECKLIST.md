# @grantcodes/astro — Validation Checklist

## Before publishing

1. Build the workspace so the UI manifest and style-dictionary outputs are current:
   ```bash
   pnpm build
   ```
2. Verify the packed inventory:
   ```bash
   pnpm --filter @grantcodes/astro test:package
   ```
   This checks every `src/` file, all export targets and `tsconfig.json`, while excluding development files.
3. Run the Astro suite:
   ```bash
   pnpm --filter @grantcodes/astro test
   ```
   The smoke test packs the Astro, UI, and style-dictionary units, installs them in temporary consumers outside the workspace, and builds them against exact `astro@7.0.0` and `astro@7.3.5`, checking that a block renders its markup. The other tests cover the blocks, server-rendered primitives, the post renderer, OG images and the Sveltia previews.
4. Confirm the working tree is clean:
   ```bash
   git diff --exit-code
   ```

CI and the release workflow run the package-content test after the build and before publishing.

## After publishing

Download the published Astro tarball, repeat the inventory check and both external consumer builds with registry dependencies, and report the released version and tested Astro pair on the tracking issue before closing it.
