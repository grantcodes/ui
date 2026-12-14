import { cemValidatorPlugin } from '@wc-toolkit/cem-validator';
import { cemSorterPlugin } from '@wc-toolkit/cem-sorter';
import { cemInheritancePlugin } from '@wc-toolkit/cem-inheritance';
import { modulePathResolverPlugin } from '@wc-toolkit/module-path-resolver';
import { elenaDefinePlugin } from '@elenajs/plugin-cem-define';
import { elenaPropPlugin } from '@elenajs/plugin-cem-prop';
import { elenaTagPlugin } from '@elenajs/plugin-cem-tag';
import { customElementJsxPlugin } from 'custom-element-jsx-integration';
import { readdirSync, readFileSync } from 'node:fs';

// Tag to built module, so the JSX types import each class's own prop types (Mf2Item, ChatMessage, …).
const modules = new Map(
  readdirSync('src/components', { recursive: true })
    .filter((file) => String(file).endsWith('.component.ts'))
    .flatMap((file) =>
      [...readFileSync(`src/components/${file}`, 'utf8').matchAll(/static tagName = '([^']+)'/g)].map(([, tag]) => [
        tag,
        `./components/${String(file).replace(/\.ts$/, '.js')}`,
      ]),
    ),
);

/** @type {import('@custom-elements-manifest/analyzer').AnalyzerConfig} */
export default {
  globs: ['src/components/**/*.component.ts', 'src/components/**/*.ts'],
  exclude: [
    '**/*.stories.ts',
    '**/*.stories.tsx',
    '**/*.test.ts',
    '**/*.test.tsx',
    '**/*.css',
    '**/*.scss',
    '**/*.styles.ts',
  ],
  // The Elena MCP reads dist/custom-elements.json.
  outdir: 'dist',
  plugins: [
    elenaDefinePlugin(),
    elenaPropPlugin(),
    elenaTagPlugin('status'),
    elenaTagPlugin('displayName'),
    modulePathResolverPlugin({
      modulePathTemplate: (modulePath) =>
        modulePath.replace(/^\/?src\//, 'dist/').replace(/\.ts$/, '.js'),
    }),
    cemInheritancePlugin(),
    cemSorterPlugin({
      deprecatedLast: true,
    }),
    cemValidatorPlugin({
      rules: {
        packageJson: {
          customElementsProperty: 'error',
        },
        // Declarations reference imported types (e.g. mf2's Mf2Item) that a component module does not export.
        manifest: { exportTypes: 'off' },
      },
    }),
    customElementJsxPlugin({
      outdir: 'dist',
      fileName: 'custom-elements.d.ts',
      componentTypePath: (_name, tag) => modules.get(tag) ?? '',
      // Elena's built-in body-copy property, on every element.
      globalEvents: '/** Body copy, for elements that show text (Elena\'s built-in `text`). */\n  text?: string;',
    }),
  ],
};
