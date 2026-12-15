import type { AstroIntegration } from "astro";
import { getViteConfig } from "./vite-config.js";
import type { AstroOgImagesOptions } from "./og-images.js";
import { getOgHooks, resolveOgOptions } from "./og-images.js";
import { resolveTheme, type UiColorScheme, type UiThemeName } from "./themes.js";

export interface UiOptions {
	theme?: UiThemeName;
	colorScheme?: UiColorScheme;
	ogImages?: boolean | AstroOgImagesOptions;
	/** Load each component's script on pages that use its tag. Defaults to true. */
	autoload?: boolean;
}

export default function integration(options?: UiOptions): AstroIntegration {
	const theme = resolveTheme(options?.theme ?? "grantcodes", options?.colorScheme ?? "dark");
	const resolved = resolveOgOptions({
		ogImages: options?.ogImages,
		colorScheme: options?.colorScheme,
		themeDefaults: theme,
	});
	const ogHooks = resolved.enabled ? getOgHooks(resolved.options) : {};

	return {
		name: "@grantcodes/astro",
		hooks: {
			"astro:config:setup": ({ updateConfig, injectScript }) => {
				// Components carry no styles of their own, so every page loads them.
				injectScript("page-ssr", "import '@grantcodes/ui/styles/components.css';");
				if (options?.autoload !== false) {
					injectScript("page", "import '@grantcodes/ui/autoload';");
				}
				if (options?.theme) {
					injectScript("page-ssr", `import '${theme.stylesheetImport}';`);
				}
				updateConfig({ vite: getViteConfig() });
			},
			"astro:config:done": ({ config }) => {
				const noExternal = config.vite?.resolve?.noExternal;
				if (Array.isArray(noExternal) && noExternal.includes("@grantcodes/ui")) {
					console.warn(
						"[@grantcodes/astro] WARNING: Your astro.config.mjs has `resolve.noExternal` including `@grantcodes/ui`, which duplicates integration-managed `ssr.noExternal`. Remove `resolve.noExternal` to avoid unexpected behavior."
					);
				}
			},
			...ogHooks,
		},
	};
}

export type { AstroOgImagesOptions } from "./og-images.js";
export type { UiThemeName, UiColorScheme } from "./themes.js";
