import adapter from "@sveltejs/adapter-cloudflare";
import {vitePreprocess} from "@sveltejs/vite-plugin-svelte";
import {sveltekit} from "@sveltejs/kit/vite";
import {defineConfig} from "vite";
import {fileURLToPath} from "node:url";

export default defineConfig({
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    server: {
        host: true,
        port: 3413,
    },
    ssr: {
        optimizeDeps: {
            // Keep framework context and error classes shared across SSR modules.
            exclude: ["svelte", "@sveltejs/kit"],
            // Avoid dependency discovery restarting SSR during the first render.
            include: [
                "@atproto-labs/handle-resolver",
                "@atproto/api",
                "@atproto/did",
                "@atproto/oauth-client-node",
                "@atproto/syntax",
                "htmlparser2",
                "masto",
            ],
        },
    },
    plugins: [
        sveltekit({
            adapter: adapter(),
            preprocess: vitePreprocess({script: true}),
        }),
    ],
});
