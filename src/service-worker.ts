/// <reference types="@sveltejs/kit" />
/// <reference lib="esnext" />
/// <reference lib="webworker" />

// $app/paths is unavailable inside a service worker; $service-worker exposes `base` itself.
import { base, build, files, prerendered, version } from '$service-worker';

const sw = self as unknown as ServiceWorkerGlobalScope;

const CACHE = `radiohub-${version}`;

// `prerendered` carries the rendered HTML pages. Without it the shell is only cached
// after a first online visit, so a cold install would still fail offline.
const PRECACHE = [...build, ...files, ...prerendered];

sw.addEventListener('install', (event) => {
	event.waitUntil(
		caches
			.open(CACHE)
			.then((cache) => cache.addAll(PRECACHE))
			.then(() => sw.skipWaiting())
	);
});

sw.addEventListener('activate', (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
			.then(() => sw.clients.claim())
	);
});

sw.addEventListener('fetch', (event) => {
	const { request } = event;

	if (request.method !== 'GET') return;

	const url = new URL(request.url);

	// ── The single most important rule in this file ────────────────────────────
	// A live radio stream is an UNBOUNDED response. Putting one in the Cache API
	// would grow until it exhausted the origin's storage quota. Every stream is
	// cross-origin, so bailing on foreign origins covers it today; the explicit
	// media checks keep it true if a same-origin proxy is ever added.
	if (url.origin !== sw.location.origin) return;
	if (request.destination === 'audio' || request.destination === 'video') return;
	if (request.headers.has('range')) return;
	// ───────────────────────────────────────────────────────────────────────────

	event.respondWith(handle(request, url));
});

async function handle(request: Request, url: URL): Promise<Response> {
	const cache = await caches.open(CACHE);

	// Build artefacts are content-hashed, so a cache hit is always current.
	if (PRECACHE.includes(url.pathname)) {
		const hit = await cache.match(url.pathname);
		if (hit) return hit;
	}

	try {
		const response = await fetch(request);
		// Opaque and error responses are not worth persisting.
		if (response.ok && response.type === 'basic') {
			cache.put(request, response.clone());
		}
		return response;
	} catch {
		const hit = await cache.match(request);
		if (hit) return hit;

		// Offline navigation: fall back to the cached app shell.
		if (request.mode === 'navigate') {
			const shell = await cache.match(`${base}/`);
			if (shell) return shell;
		}

		return new Response('Offline', { status: 503, statusText: 'Offline' });
	}
}
