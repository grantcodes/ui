import { fileURLToPath } from "node:url";

// By path: a bare specifier would resolve from the UI package, which does not depend on this one.
const shim = JSON.stringify(fileURLToPath(new URL("./elena-shim.ts", import.meta.url)));
const elenaComponent = /[\\/](?:@grantcodes[\\/]ui|packages[\\/]ui)[\\/].*\.component\.[jt]s$/;

/**
 * Elena classes extend HTMLElement when their module loads, so on the server each component
 * module imports the shim first, whatever order the bundler loads its chunks in.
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
		// Bundled on the server so elenaShim() reaches the component modules.
		ssr: {
			noExternal: ["@grantcodes/ui"],
		},
		plugins: [elenaShim()],
	};
}
