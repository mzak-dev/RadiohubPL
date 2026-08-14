import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// Served from https://mzak-dev.github.io/RadiohubPL/, so every asset URL needs the
// /RadiohubPL prefix. CI passes BASE_PATH; local dev and a future custom domain use ''.
const base = process.env.BASE_PATH ?? '';

/** @type {import('@sveltejs/kit').Config} */
export default {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		// relative: false keeps asset URLs absolute and base-prefixed, which the service
		// worker needs — relative URLs resolve differently depending on the requesting page.
		paths: { base, relative: false },
		prerender: { handleHttpError: 'fail' }
	}
};
