import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [storybookTest({ configDir: path.join(dirname, '.storybook') })],
        test: {
          name: 'storybook',
          deps: { optimizer: { client: { enabled: false } } },
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({ contextOptions: { reducedMotion: 'reduce' } }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
      // Stories tagged `motion` run again with motion allowed, so their animated states are tested too.
      {
        extends: true,
        plugins: [storybookTest({ configDir: path.join(dirname, '.storybook'), tags: { include: ['motion'] } })],
        test: {
          name: 'storybook-motion',
          deps: { optimizer: { client: { enabled: false } } },
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({ contextOptions: { reducedMotion: 'no-preference' } }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
