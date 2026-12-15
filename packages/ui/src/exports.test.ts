import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgPath = path.resolve(__dirname, '..', 'package.json');
const pkgRoot = path.dirname(pkgPath);
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
const exports = pkg.exports;

// All 34 component CSS files expected to exist on disk
// These are resolved via the ./components/* wildcard export
const expectedComponentCss = [
  'accordion/accordion.css',
  'app-bar/app-bar.css',
  'avatar/avatar.css',
  'badge/badge.css',
  'breadcrumb/breadcrumb.css',
  'button/button.css',
  'button-group/button-group.css',
  'card/card.css',
  'code-preview/code-preview.css',
  'container/container.css',
  'cta/cta.css',
  'dialog/dialog.css',
  'dropdown/dropdown.css',
  'dropzone/dropzone.css',
  'feature-list/feature-list.css',
  'footer/footer.css',
  'form-field/form-field.css',
  'gallery/gallery.css',
  'hero/hero.css',
  'icon/icon.css',
  'list/list.css',
  'loading/loading.css',
  'logo-cloud/logo-cloud.css',
  'media-text/media-text.css',
  'newsletter/newsletter.css',
  'notice/notice.css',
  'pagination/pagination.css',
  'pricing/pricing.css',
  'sidebar/sidebar.css',
  'stats/stats.css',
  'tabs/tabs.css',
  'testimonials/testimonials.css',
  'toast/toast.css',
  'tooltip/tooltip.css',
];

describe('package.json exports', () => {
  describe('component CSS files exist (resolved via ./components/* wildcard)', () => {
    for (const cssFile of expectedComponentCss) {
      it(`src/components/${cssFile} exists on disk`, () => {
        const fullPath = path.resolve(pkgRoot, 'src', 'components', cssFile);
        assert.ok(fs.existsSync(fullPath), `CSS file does not exist: ${fullPath}`);
      });
    }

    it('has ./components/* wildcard export that covers CSS files', () => {
      assert.ok(exports['./components/*'], 'Missing ./components/* wildcard export');
    });
  });

  describe('focus-ring shared styles export', () => {
    it('has export for ./styles/focus-ring.css', () => {
      assert.ok(
        exports['./styles/focus-ring.css'] !== undefined,
        'Missing export for ./styles/focus-ring.css',
      );
    });

    it('./styles/focus-ring.css points at the built path and the source file exists', () => {
      const exportValue = exports['./styles/focus-ring.css'];
      const filePath = typeof exportValue === 'string' ? exportValue : exportValue?.import;
      assert.ok(filePath, 'No file path found for ./styles/focus-ring.css');
      assert.ok(
        filePath.endsWith('css/util/focus-ring.css'),
        `Unexpected focus-ring export path: ${filePath}`,
      );
      const sourcePath = path.resolve(pkgRoot, 'src', 'css', 'util', 'focus-ring.css');
      assert.ok(fs.existsSync(sourcePath), `Source file does not exist: ${sourcePath}`);
    });
  });

  describe('React icon exports', () => {
    it('re-exports Lucide components without changing their identity', async () => {
      const icons = await import('@grantcodes/ui/icons/react');
      const lucide = await import('lucide-react');
      assert.equal(icons.Reply, lucide.Reply);
      assert.equal(icons.createLucideIcon, lucide.createLucideIcon);
      assert.deepEqual(exports['./icons/react'], {
        types: './dist/icons.react.d.ts',
        import: './dist/icons.react.js',
      });
    });

    it('only bundles the selected React icon and no web components', async () => {
      const result = await build({
        stdin: {
          contents: "export { Reply } from '@grantcodes/ui/icons/react';",
          resolveDir: pkgRoot,
        },
        bundle: true,
        write: false,
        metafile: true,
        format: 'esm',
        platform: 'browser',
        external: ['react'],
      });
      const inputs = Object.values(result.metafile.outputs).flatMap((output) =>
        Object.entries(output.inputs)
          .filter(([, input]) => input.bytesInOutput > 0)
          .map(([name]) => name),
      );
      const iconFiles = inputs.filter((name) => name.includes('lucide-react/dist/esm/icons/'));
      assert.equal(iconFiles.length, 1);
      assert.match(iconFiles[0], /\/reply\.mjs$/);
      assert.ok(!inputs.some((name) => name.includes('lucide-static')));
      assert.ok(!inputs.some((name) => name.includes('components/icon')));
    });

    it('keeps static icons independent of React', async () => {
      const result = await build({
        stdin: {
          contents: "export { Reply } from '@grantcodes/ui/icons';",
          resolveDir: pkgRoot,
        },
        bundle: true,
        write: false,
        metafile: true,
        format: 'esm',
        platform: 'browser',
      });
      assert.ok(!Object.keys(result.metafile.inputs).some((name) => name.includes('react')));
    });
  });

  describe('map', () => {
    it('keeps MapLibre out of the barrel, in a dynamically imported chunk', async () => {
      const result = await build({
        stdin: { contents: "export * from '@grantcodes/ui'; import '@grantcodes/ui/components/map/map.js';", resolveDir: pkgRoot },
        bundle: true,
        splitting: true,
        outdir: 'out',
        write: false,
        metafile: true,
        format: 'esm',
        platform: 'browser',
        external: ['*.css'],
      });
      const outputs = result.metafile.outputs;
      const entry = Object.keys(outputs).find((name) => outputs[name]?.entryPoint);
      const staticGraph = new Set<string>();
      const visit = (name: string) => {
        if (staticGraph.has(name)) return;
        staticGraph.add(name);
        for (const imported of outputs[name]?.imports ?? []) {
          if (imported.kind === 'import-statement' && !imported.external) visit(imported.path);
        }
      };
      assert.ok(entry);
      visit(entry);
      const bundles = (names: string[]) =>
        names.some((name) =>
          Object.keys(outputs[name]?.inputs ?? {}).some((input) => input.includes('maplibre-gl')),
        );
      assert.equal(bundles([...staticGraph]), false, 'maplibre-gl is in the static import graph');
      assert.equal(bundles(Object.keys(outputs)), true, 'maplibre-gl is in a lazy chunk');
    });
  });

  describe('autoload', () => {
    it('has a loader for every tag in the manifest', async () => {
      const { loaders } = await import('./lib/component-loaders.js');
      const manifest = JSON.parse(
        fs.readFileSync(path.resolve(pkgRoot, 'dist', 'custom-elements.json'), 'utf-8'),
      );
      const tags = manifest.modules
        .flatMap((module: { declarations?: { tagName?: string }[] }) => module.declarations ?? [])
        .map((declaration: { tagName?: string }) => declaration.tagName)
        .filter(Boolean)
        .sort();
      assert.deepEqual(Object.keys(loaders).sort(), tags);
    });

    it('keeps every component out of the entry, in lazy chunks', async () => {
      const result = await build({
        stdin: { contents: "import '@grantcodes/ui/autoload';", resolveDir: pkgRoot },
        bundle: true,
        splitting: true,
        outdir: 'out',
        write: false,
        metafile: true,
        format: 'esm',
        platform: 'browser',
        external: ['*.css'],
      });
      const outputs = result.metafile.outputs;
      // Lazy chunks have an entryPoint too.
      const entry = Object.keys(outputs).find((name) => outputs[name]?.entryPoint === '<stdin>');
      assert.ok(entry);
      const inputs = Object.keys(outputs[entry]?.inputs ?? {});
      assert.ok(!inputs.some((input) => input.includes('/components/')), 'a component is in the entry');
      const lazy = outputs[entry]?.imports.filter((imported) => imported.kind === 'dynamic-import');
      assert.ok((lazy?.length ?? 0) > 40, 'components are not split into lazy chunks');
    });
  });

  describe('chat export', () => {
    it('loads on a server without a DOM', async () => {
      assert.equal(typeof globalThis.document, 'undefined');
      const chat = await import('@grantcodes/ui/chat');
      for (const name of [
        'userMessage',
        'assistantMessage',
        'messageText',
        'applyChatEvent',
        'reduceChatEvents',
        'groupActivity',
        'ChatController',
        'readSSE',
        'chatEventsToSSE',
        'readChatEventStream',
        'openAIToChatEvents',
        'parseArgs',
      ]) {
        assert.equal(typeof chat[name as keyof typeof chat], 'function', name);
      }
    });

    it('bundles no components, Lit or Markdown dependencies', async () => {
      const result = await build({
        stdin: { contents: "export * from '@grantcodes/ui/chat';", resolveDir: pkgRoot },
        bundle: true,
        write: false,
        metafile: true,
        format: 'esm',
        platform: 'neutral',
      });
      const inputs = Object.keys(result.metafile.inputs).filter((name) => name !== '<stdin>');
      assert.ok(
        inputs.every((name) => name.includes('dist/chat')),
        inputs.join('\n'),
      );
    });
  });

  describe('existing exports preserved', () => {
    it('has root export (.)', () => {
      assert.ok(exports['.'], 'Missing root export');
      assert.ok(exports['.'].import, 'Missing root import');
    });

    it('has ./icons export', () => {
      assert.ok(exports['./icons'], 'Missing ./icons export');
    });

    it('has ./styles/base.css export', () => {
      assert.ok(exports['./styles/base.css'], 'Missing ./styles/base.css export');
    });

    it('has ./styles/themes/* export', () => {
      assert.ok(exports['./styles/themes/*'], 'Missing ./styles/themes/* export');
    });

    it('has ./components/* wildcard export', () => {
      assert.ok(exports['./components/*'], 'Missing ./components/* wildcard export');
    });

    it('ships the built dist directory', () => {
      assert.ok(Array.isArray(pkg.files), 'Missing files array in package.json');
      assert.ok(pkg.files.includes('dist/**/*'), 'files must include "dist/**/*"');
    });
  });
});
