import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ mode }) => {
	// Vite uses "production" for ordinary builds, including the default Worker.
	const target = process.env.CLOUDFLARE_ENV ?? mode;
	const staging = target === "staging";
	const production =
		target === "worker-production" || process.env.CLOUDFLARE_ENV === "production";
	const D1 = bindings.d1({
		name: "weekview",
		id: "e0dc43ff-6f9f-4366-91dd-190d8d5ac78e",
	});

	return {
		worker: {
			name: staging
				? "weekview-staging"
				: production
					? "weekview-production"
					: "weekview",
			compatibilityDate: "2026-02-17",
			compatibilityFlags: ["nodejs_compat"],
			entrypoint: "@tanstack/react-start/server-entry",
			workersDev: staging || production ? false : undefined,
			domains: production
				? ["weekview.amsryq.dev", "www.weekview.amsryq.dev"]
				: undefined,
			observability: { enabled: true, headSamplingRate: staging ? 1 : undefined },
			env: staging ? { D1 } : {
				D1,
				VITE_UITM_MOCK: bindings.text("true"),
				VITE_ENABLE_PAYWALL: bindings.text("false"),
				VITE_SHOW_WATERMARK_OPTION: bindings.text("true"),
			},
		},
	};
});
