import minimist from 'minimist';
import StyleDictionary from 'style-dictionary';
import { generateOklchScale } from './lib/color-generator.js';

/**
 * Auto-palette preprocessor
 * Walks the token tree looking for nodes with autoPalette: true and a base value.
 * Replaces them with a generated 100-900 oklch scale.
 */
StyleDictionary.registerPreprocessor({
  name: 'auto-palette',
  preprocessor: (dictionary) => {
    const walkTokens = (obj) => {
      if (!obj || typeof obj !== 'object') return;

      for (const [key, child] of Object.entries(obj)) {
        if (key === 'value' || key === 'autoPalette') continue;

        // Check if this child node has autoPalette: true and a base value
        if (
          child &&
          typeof child === 'object' &&
          child.autoPalette === true &&
          child.base &&
          child.base.value
        ) {
          const baseValue = child.base.value;
          const scale = generateOklchScale(baseValue);

          // Remove autoPalette flag and base token
          delete child.autoPalette;
          delete child.base;

          // Add generated shade tokens
          for (const [shade, value] of Object.entries(scale)) {
            child[shade] = { value };
          }
        }

        walkTokens(child);
      }
    };

    walkTokens(dictionary);
    return dictionary;
  },
});

/**
 * List of themes to build
 * 1) Add your new theme here in order to have it show up in the dropdown
 */
const AVAILABLE_THEMES = ['wireframe', 'grantcodes', 'todomap', 'grantina'];

/**
 * Look for args passed on the command line
 * 1) Used to build a single theme if needed
 * 2) Pass in the theme name as an argument
 * 3) If no argument is passed, build all themes
 */
const args = minimist(process.argv.slice(2));
const theme = args.theme;

/**
 * Generate a Theme-Specific Config
 * This accepts a theme parameter, which is used to control which set of
 * tokens to compile, and to define theme-specific compiled output.
 * @param {string} theme
 */
const getStyleDictionaryConfig = (theme) => {
  /**
   * Register a name transform that produces css-variable-ready names with
   * g-theme- prefix for tier-2/3 tokens and g- for tier-1/core tokens.
   * Hardcodes the "g" prefix (the project-wide CSS variable prefix).
   */
  StyleDictionary.registerTransform({
    name: 'name/css-theme-prefix',
    type: 'name',
    transform: (token) => {
      const cleanPath = token.path
        .map((segment) => (segment.startsWith('@') ? segment.substring(1) : segment))
        .filter((segment) => segment !== '')
        .join('-');
      return `g-${cleanPath}`;
    },
  });

  /**
   * Register the custom/css-tokens transform group.
   * Uses the same transforms as the built-in css group, but replaces name/kebab
   * with name/css-theme-prefix so tier-2/3 tokens get --g-theme-* CSS variable names.
   */
  StyleDictionary.registerTransformGroup({
    name: 'custom/css-tokens',
    transforms: [
      'attribute/cti',
      'name/css-theme-prefix',
      'time/seconds',
      'html/icon',
      'size/rem',
      'color/css',
      'asset/url',
      'fontFamily/css',
      'cubicBezier/css',
      'strokeStyle/css/shorthand',
      'border/css/shorthand',
      'typography/css/shorthand',
      'transition/css/shorthand',
      'shadow/css/shorthand',
    ],
  });

  // Register the JSON formatter
  StyleDictionary.registerFormat({
    name: 'json/flat/custom',
    format: (dictionary) => {
      const transformedTokens = {};

      // Shadows ship as their `@` shorthand (box-shadow.sm.@ -> g-box-shadow-sm), not their parts
      dictionary.allTokens.forEach((token) => {
        const path = token.path.filter((segment) => segment !== '@');
        if (path[0] === 'box-shadow' && path.length > 2) return;
        transformedTokens[`g-${path.join('-')}`] = token.value;
      });

      return JSON.stringify(transformedTokens, null, 2);
    },
  });

  /**
   * Register the name/theme-prefix transform
   * 1) Used to prefix the token name with the theme name
   * 2) If the token is from tier-2 or tier-3, prefix it with `GTheme` for JS
   * 3) Otherwise, prefix it with `G` for JS
   */
  StyleDictionary.registerTransform({
    name: 'name/theme-prefix',
    type: 'name',
    transform: (token) => {
      const cleanPath = token.path
        .map((segment) => (segment.startsWith('@') ? segment.substring(1) : segment))
        .filter((segment) => segment !== '')
        .join('-');

      return `G${cleanPath
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('')}`;
    },
  });

  /**
   * Register the custom/js transform group
   */
  StyleDictionary.registerTransformGroup({
    name: 'custom/js',
    transforms: ['attribute/cti', 'name/theme-prefix'],
  });

  /**
   * Define the config
   * 1) Used to define the platforms, prefixes, etc. to build the tokens with/for
   */
  const config = {
    preprocessors: ['auto-palette'],
    source: [
      `./tokens/core/01-ref/**/*.json`,
      `./tokens/${theme}/01-ref/**/*.json`,
      `./tokens/core/02-semantic/**/*.json`,
      `./tokens/${theme}/02-semantic/**/*.json`,
      `./tokens/core/03-components/**/*.json`,
      `./tokens/${theme}/03-components/**/*.json`,
    ],
    log: {
      // Set the log level to show errors, warnings, and info messages
      verbosity: 'verbose',
    },
    platforms: {
      ts: {
        transformGroup: 'custom/js',
        prefix: 'G',
        buildPath: `./dist/js/${theme}/`,
        filter: {
          attributes: {
            category: 'theme',
          },
        },
        files: [
          {
            destination: 'style-dictionary.js',
            format: 'javascript/es6',
          },
          {
            destination: 'style-dictionary.d.ts',
            format: 'typescript/es6-declarations',
          },
        ],
      },
      css: {
        transformGroup: 'css',
        prefix: 'g',
        buildPath: `./dist/css/${theme}/`,
        files: [
          {
            destination: `${theme}.css`,
            format: 'css/variables',
            options: {
              selector: `:root, .${theme}`,
              outputReferences: true,
            },
          },
        ],
      },
      'css-tokens': {
        transformGroup: 'custom/css-tokens',
        buildPath: `./dist/css/${theme}/`,
        files: [
          {
            destination: 'tokens.css',
            format: 'css/variables',
            options: {
              selector: `:root, .${theme}`,
              outputReferences: true,
            },
          },
        ],
      },
      json: {
        transformGroup: 'css',
        prefix: 'g',
        buildPath: `./dist/json/${theme}/`,
        files: [
          {
            destination: 'tokens.json',
            format: 'json/flat/custom',
          },
        ],
      },
    },
  };

  return config;
};

/**
 * Build the tokens
 * 1) If no theme is specified, build all themes
 * 2) Otherwise, build the specified theme
 */
const buildTheme = async (themeName) => {
  console.log(`\n🏗️ Building ${themeName.toUpperCase()} theme`);
  const themeConfig = getStyleDictionaryConfig(themeName);
  const StyleDictionaryExtended = new StyleDictionary(themeConfig);
  await StyleDictionaryExtended.buildAllPlatforms();
};

if (!theme) {
  console.log('🚧 No theme specified, building all themes...');
  for (const themeName of AVAILABLE_THEMES) {
    await buildTheme(themeName);
  }
} else {
  await buildTheme(theme);
}
