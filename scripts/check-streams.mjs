#!/usr/bin/env node
/**
 * Probe every stream endpoint in the catalogue and print a pass/fail table.
 *
 * Why this exists: the station URLs were written in an environment with no outbound
 * access to radio hosts, so none of them could be verified at authoring time. Rather
 * than ship unverifiable data with no way to check it, run this from a machine that
 * does have network access:
 *
 *     pnpm check:streams
 *     pnpm check:streams --timeout 15000 --concurrency 4
 *
 * A station is considered reachable if the server answers with a success status and
 * an audio-ish content-type. Streams are infinite, so the request is aborted as soon
 * as headers arrive — nothing is downloaded beyond that.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(__dirname, '../src/lib/data/stations.ts');

function arg(name, fallback) {
	const i = process.argv.indexOf(`--${name}`);
	return i === -1 ? fallback : Number(process.argv[i + 1]);
}

const TIMEOUT = arg('timeout', 10000);
const CONCURRENCY = arg('concurrency', 6);

/**
 * Parsed with a regex rather than by importing the module: this script runs on plain
 * node with no TypeScript loader, and the shape here is a flat literal list.
 */
function readStations() {
	const src = readFileSync(SOURCE, 'utf8');
	const entries = [];
	const re = /id:\s*'([^']+)',\s*\n\s*name:\s*'([^']+)',\s*\n\s*genre:\s*'([^']+)',\s*\n\s*stream:\s*'([^']+)'/g;
	let m;
	while ((m = re.exec(src)) !== null) {
		entries.push({ id: m[1], name: m[2], genre: m[3], stream: m[4] });
	}
	return entries;
}

async function probe(station) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TIMEOUT);
	const started = Date.now();

	try {
		const res = await fetch(station.stream, {
			method: 'GET',
			redirect: 'follow',
			signal: controller.signal,
			headers: {
				// Some Icecast/Shoutcast servers reject unknown agents outright.
				'user-agent': 'Mozilla/5.0 (compatible; RadioHubStreamCheck/1.0)',
				icy: '1',
				range: 'bytes=0-1'
			}
		});

		const ms = Date.now() - started;
		const type = res.headers.get('content-type') ?? '';
		// Abort immediately — a live stream never ends on its own.
		controller.abort();

		if (!res.ok && res.status !== 206) {
			return { ...station, ok: false, ms, detail: `HTTP ${res.status}` };
		}
		const audioish = /audio|mpeg|aacp?|ogg|octet-stream|application\/vnd\.apple/i.test(type);
		return {
			...station,
			ok: audioish,
			ms,
			detail: audioish ? type.split(';')[0] : `unexpected content-type: ${type || 'none'}`
		};
	} catch (err) {
		const ms = Date.now() - started;
		const detail = err.name === 'AbortError' ? `timeout after ${TIMEOUT}ms` : err.cause?.code || err.message;
		return { ...station, ok: false, ms, detail };
	} finally {
		clearTimeout(timer);
	}
}

async function pool(items, size, worker) {
	const results = [];
	let cursor = 0;
	const runners = Array.from({ length: Math.min(size, items.length) }, async () => {
		while (cursor < items.length) {
			const index = cursor++;
			results[index] = await worker(items[index]);
		}
	});
	await Promise.all(runners);
	return results;
}

const stations = readStations();

if (stations.length === 0) {
	console.error(`Could not parse any stations from ${SOURCE}`);
	process.exit(2);
}

console.log(`Probing ${stations.length} streams (timeout ${TIMEOUT}ms, concurrency ${CONCURRENCY})…\n`);

const results = await pool(stations, CONCURRENCY, probe);
const nameWidth = Math.max(...results.map((r) => r.name.length));

for (const r of results) {
	const mark = r.ok ? '\x1b[32m  OK  \x1b[0m' : '\x1b[31m FAIL \x1b[0m';
	console.log(`${mark} ${r.name.padEnd(nameWidth)}  ${String(r.ms).padStart(5)}ms  ${r.detail}`);
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} reachable`);

if (failed.length > 0) {
	console.log(`\nFix these in src/lib/data/stations.ts (one line each):`);
	for (const f of failed) console.log(`  ${f.id.padEnd(18)} ${f.stream}`);
}

process.exit(failed.length > 0 ? 1 : 0);
