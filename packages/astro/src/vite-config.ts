import { fileURLToPath } from "node:url";
import { cssImportAttributes } from "@grantcodes/ui/vite-plugin";

// By path: a bare specifier would resolve from the UI package, which does not depend on this one.
const shim = JSON.stringify(fileURLToPath(new URL("./elena-shim.ts", import.meta.url)));
const elenaComponent = /[\\/](?:@grantcodes[\\/]ui|packages[\\/]ui)[\\/].*\.component\.[jt]s$/;

/**
 * Elena classes extend HTMLElement when their module loads. The page-level shim import can run
 * after a component chunk the bundler split out, so on the server each component imports it first.
 */
function elenaShim() {
	return {
		name: "grantcodes-elena-shim",
		enforce: "pre" as const,
		transform(code: string, id: string, options?: { ssr?: boolean }) {
			if (!options?.ssr || !elenaComponent.test(id) || !code.includes("Elena(")) return;
			return { code: `import ${shim};\n${code}`, map: null };
		},
	};
}

export function getViteConfig() {
	return {
		optimizeDeps: {
			exclude: ["@grantcodes/ui"],
		},
		ssr: {
			noExternal: ["@grantcodes/ui"],
		},
		plugins: [cssImportAttributes(), elenaShim()],
	};
}
