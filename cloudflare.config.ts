import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "refract-ui",
		compatibilityDate: "2026-12-28",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "./workers/app.ts",
		observability: {
			enabled: true,
			traces: {
				enabled: true,
			},
		},
		domains: [
			"refractui.com",
			// Leads to the address without it (workers/app.ts).
			"www.refractui.com",
		],
	},
});
