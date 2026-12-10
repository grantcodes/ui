import { setCustomElementsManifest } from "@storybook/web-components-vite";
import { setStorybookHelpersConfig } from "@wc-toolkit/storybook-helpers";
import { withThemeByClassName } from "@storybook/addon-themes";
import manifest from "../custom-elements.json" with { type: "json" };

setCustomElementsManifest(manifest);

setStorybookHelpersConfig({});

// Available themes
const THEMES = {
	grantcodes: "grantcodes",
	grantina: "grantina",
	todomap: "todomap",
	wireframe: "wireframe",
};

// Enable/disable theme CSS files
const toggleThemeCSS = (theme) => {
	if (typeof document === "undefined") return;

	Object.keys(THEMES).forEach((themeName) => {
		const link = document.getElementById(`theme-${themeName}`);
		if (link) {
			link.disabled = themeName !== theme;
		}
	});

	// Update the theme attribute
	document.documentElement.setAttribute("data-theme", theme);
};

// Apply color scheme class to <html>
const applyColorScheme = (scheme) => {
	if (typeof document === "undefined") return;
	const html = document.documentElement;
	html.classList.remove("dark", "light");
	if (scheme === "dark" || scheme === "light") {
		html.classList.add(scheme);
	}
	// "auto" = no class, lets @media (prefers-color-scheme) take effect
};

// Allo (todomap) has a roundness axis. A later @font-face with the same descriptors wins, so swapping this
// style tag lets the toolbar try roundness values without editing allo.css.
const ALLO_URL = new URL("../../style-dictionary/assets/fonts/allo-variable.woff2", import.meta.url).href;
const applyRoundness = (roundness) => {
	if (typeof document === "undefined") return;
	document.getElementById("allo-roundness")?.remove();
	if (roundness === "theme") return;
	const style = document.createElement("style");
	style.id = "allo-roundness";
	style.textContent = `@font-face { font-family: Allo; font-style: normal; font-weight: 100 900; font-display: swap; font-variation-settings: "ROND" ${roundness}; src: url("${ALLO_URL}") format("woff2"); }`;
	document.head.append(style);
};

const preview = {
	parameters: {
		layout: "padded",
		controls: {
			expanded: true,
		},
	},
	globalTypes: {
		colorScheme: {
			description: "Color scheme (light/dark mode)",
			toolbar: {
				title: "Color Scheme",
				icon: "mirror",
				items: [
					{ value: "auto", title: "Auto (System)" },
					{ value: "light", title: "Light" },
					{ value: "dark", title: "Dark" },
				],
				dynamicTitle: true,
			},
		},
		roundness: {
			description: "Allo roundness (todomap theme)",
			toolbar: {
				title: "Roundness",
				icon: "circlehollow",
				items: [
					{ value: "theme", title: "Theme default (75)" },
					{ value: "0", title: "0 Sharp" },
					{ value: "25", title: "25" },
					{ value: "50", title: "50 Friendly" },
					{ value: "75", title: "75" },
					{ value: "100", title: "100 Round" },
				],
				dynamicTitle: true,
			},
		},
	},
	initialGlobals: {
		colorScheme: "auto",
		roundness: "theme",
	},
	tags: ["autodocs"],
	decorators: [
		withThemeByClassName({
			themes: THEMES,
			defaultTheme: "grantcodes",
			parentSelector: "html",
		}),
		(Story, context) => {
			const theme = context.globals?.theme || "grantcodes";
			const colorScheme = context.globals?.colorScheme || "auto";
			const roundness = String(context.globals?.roundness ?? "theme");

			if (typeof window !== "undefined") {
				requestAnimationFrame(() => {
					toggleThemeCSS(theme);
					applyColorScheme(colorScheme);
					applyRoundness(roundness);
				});
			}

			return Story();
		},
	],
};

export default preview;
