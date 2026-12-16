import { describe, it, before } from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import Color from "colorjs.io";

const THEMES = ["grantcodes", "wireframe", "todomap", "grantina"];
const OUTLINE_TOKENS = [
	"g-button-color-outline",
	"g-button-secondary-color-outline",
	"g-button-neutral-color-outline",
	"g-button-danger-color-outline",
];
const SURFACES = [
	"g-color-background-default",
	"g-color-background-strong",
	"g-color-background-subtle",
];
const MODES = ["light", "dark"];

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Splits `light-dark(a, b)` into `[a, b]`; any other value applies to both schemes. */
const splitLightDark = (value) => {
	const inner = value.match(/^light-dark\((.*)\)$/)?.[1];
	if (!inner) return [value, value];
	let depth = 0;
	for (let i = 0; i < inner.length; i++) {
		if (inner[i] === "(") depth++;
		else if (inner[i] === ")") depth--;
		else if (inner[i] === "," && depth === 0) {
			return [inner.slice(0, i).trim(), inner.slice(i + 1).trim()];
		}
	}
	throw new Error(`Unparseable light-dark() value: ${value}`);
};

// Browsers clip out-of-gamut oklch to sRGB on screen, which is what axe measures.
const toScreen = (value) => new Color(value).toGamut({ space: "srgb", method: "clip" });

describe("Outline and ghost button contrast", () => {
	before(() => {
		execSync("node ./build.js", { cwd: packageRoot, stdio: "pipe" });
	});

	for (const theme of THEMES) {
		it(`${theme}: outline colours reach 4.5:1 on every surface in light and dark`, () => {
			const tokens = JSON.parse(
				fs.readFileSync(path.join(packageRoot, "dist", "json", theme, "tokens.json"), "utf8"),
			);
			for (const token of OUTLINE_TOKENS) {
				assert.ok(tokens[token], `Expected ${token} in ${theme}`);
				for (const surface of SURFACES) {
					for (const [index, mode] of MODES.entries()) {
						const ratio = toScreen(splitLightDark(tokens[surface])[index]).contrast(
							toScreen(splitLightDark(tokens[token])[index]),
							"WCAG21",
						);
						assert.ok(
							ratio >= 4.5,
							`${theme} ${mode}: ${token} on ${surface} is ${ratio.toFixed(2)}:1`,
						);
					}
				}
			}
		});
	}
});
