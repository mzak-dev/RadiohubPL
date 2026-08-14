import { base } from '$app/paths';

export const prerender = true;

/**
 * Served from a route rather than static/ because start_url, scope and icon paths all
 * need the deploy base prefix — a hardcoded "/" breaks the moment the site lives at
 * /RadiohubPL/. The old hand-written manifest.json got this wrong in three ways: it
 * declared a .png as image/jpeg, at 16x16, with a relative start_url.
 */
export function GET() {
	const manifest = {
		name: 'RadioHub — polskie radio online',
		short_name: 'RadioHub',
		description: 'Polskie stacje radiowe w jednym miejscu. Bez reklam, bez rejestracji.',
		lang: 'pl',
		start_url: `${base}/`,
		scope: `${base}/`,
		display: 'standalone',
		background_color: '#080b0a',
		theme_color: '#080b0a',
		categories: ['music', 'entertainment'],
		icons: [
			{ src: `${base}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
			{ src: `${base}/icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
			{
				src: `${base}/icons/icon-512-maskable.png`,
				sizes: '512x512',
				type: 'image/png',
				purpose: 'maskable'
			}
		]
	};

	return new Response(JSON.stringify(manifest, null, 2), {
		headers: { 'content-type': 'application/manifest+json' }
	});
}
