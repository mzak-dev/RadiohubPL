import { browser } from '$app/environment';

/**
 * localStorage helpers that survive both prerendering (no `window` in Node) and
 * private-browsing modes where reads/writes throw instead of returning null.
 */
export function readJSON<T>(key: string, fallback: T): T {
	if (!browser) return fallback;
	try {
		const raw = localStorage.getItem(key);
		return raw === null ? fallback : (JSON.parse(raw) as T);
	} catch {
		return fallback;
	}
}

export function writeJSON(key: string, value: unknown): void {
	if (!browser) return;
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Quota exceeded or storage disabled — preferences are not worth throwing over.
	}
}
