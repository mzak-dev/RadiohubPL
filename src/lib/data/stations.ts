import type { Genre, Station } from '$lib/types';

/**
 * THE STATION CATALOGUE — the single source of truth for the whole app.
 *
 * ─── About these stream URLs ──────────────────────────────────────────────────
 * Every endpoint below is an `https://` URL published by the broadcaster. The
 * original 2019 site used `http://` throughout, which modern browsers block as
 * mixed content on an https page — that is why none of it played any more.
 *
 * These URLs could NOT be verified from the environment this was written in
 * (outbound access to radio hosts was blocked), and broadcasters do rotate CDN
 * hostnames. Run `pnpm check:streams` to probe every endpoint from your machine;
 * it prints a pass/fail table. Fixing a station is a one-line edit here — the
 * player already degrades to a visible "unavailable" state for anything broken,
 * so a stale URL is a cosmetic problem, never a crash.
 * ──────────────────────────────────────────────────────────────────────────────
 */

export const GENRES: Genre[] = [
	'pop',
	'rock',
	'dance',
	'talk',
	'alternative',
	'oldies',
	'classical'
];

export const stations: Station[] = [
	// ─── RMF group ──────────────────────────────────────────────────────────────
	{
		id: 'rmf-fm',
		name: 'RMF FM',
		genre: 'pop',
		stream: 'https://rs101-krk-cyfronet.rmfstream.pl/RMFFM48',
		tile: { initials: 'RMF', from: '#1e3a8a', to: '#3b82f6' },
		description: {
			pl: 'Najpopularniejsza polska stacja komercyjna — hity i serwisy informacyjne.',
			en: "Poland's biggest commercial station — chart hits and news on the hour."
		}
	},
	{
		id: 'rmf-maxxx',
		name: 'RMF MAXXX',
		genre: 'dance',
		stream: 'https://rs101-krk-cyfronet.rmfstream.pl/RMFMAXXX48',
		tile: { initials: 'MXX', from: '#7c2d92', to: '#e879f9' },
		description: {
			pl: 'Młodsza siostra RMF FM — dance, pop i największe przeboje.',
			en: "RMF FM's younger sibling — dance, pop and the biggest hits."
		}
	},
	{
		id: 'rmf-classic',
		name: 'RMF Classic',
		genre: 'classical',
		stream: 'https://rs101-krk-cyfronet.rmfstream.pl/RMFCLASSIC48',
		tile: { initials: 'CLS', from: '#78350f', to: '#d4a03c' },
		description: {
			pl: 'Muzyka klasyczna, filmowa i jazz w przystępnym wydaniu.',
			en: 'Classical, film scores and jazz in an accessible format.'
		}
	},
	{
		id: 'rmf-dance',
		name: 'RMF Dance',
		genre: 'dance',
		stream: 'https://rs101-krk-cyfronet.rmfstream.pl/RMFDANCE48',
		tile: { initials: 'DNC', from: '#0e7490', to: '#22d3ee' },
		description: {
			pl: 'Klubowe brzmienia i taneczne remiksy bez przerwy.',
			en: 'Club sounds and dance remixes around the clock.'
		}
	},

	// ─── Eurozet ────────────────────────────────────────────────────────────────
	{
		id: 'radio-zet',
		name: 'Radio ZET',
		genre: 'pop',
		stream: 'https://n-15-15.dcs.redcdn.pl/sc/o2/Eurozet/live/audio.livx?audio=5',
		tile: { initials: 'ZET', from: '#a16207', to: '#facc15' },
		description: {
			pl: 'Ogólnopolska stacja z muzyką pop i mocnym serwisem informacyjnym.',
			en: 'National pop station with a strong news desk.'
		}
	},
	{
		id: 'meloradio',
		name: 'Meloradio',
		genre: 'oldies',
		stream: 'https://n-14-2.dcs.redcdn.pl/sc/o2/Eurozet/live/meloradio.livx?audio=5',
		tile: { initials: 'MEL', from: '#9a3412', to: '#fb923c' },
		description: {
			pl: 'Melodyjne przeboje z lat 70., 80. i 90.',
			en: 'Melodic hits from the 70s, 80s and 90s.'
		}
	},
	{
		id: 'antyradio',
		name: 'Antyradio',
		genre: 'rock',
		stream: 'https://n-21-2.dcs.redcdn.pl/sc/o2/Eurozet/live/antyradio.livx?audio=5',
		tile: { initials: 'ANT', from: '#7f1d1d', to: '#ef4444' },
		description: {
			pl: 'Rock, metal i alternatywa — bez kompromisów.',
			en: 'Rock, metal and alternative — no compromises.'
		}
	},
	{
		id: 'chillizet',
		name: 'Chillizet',
		genre: 'alternative',
		stream: 'https://n-15-2.dcs.redcdn.pl/sc/o2/Eurozet/live/chillizet.livx?audio=5',
		tile: { initials: 'CHL', from: '#115e59', to: '#42dca3' },
		description: {
			pl: 'Spokojne, nastrojowe granie na cały dzień.',
			en: 'Calm, laid-back listening all day long.'
		}
	},

	// ─── Grupa Eska / ZPR Media ─────────────────────────────────────────────────
	{
		id: 'eska',
		name: 'Radio Eska',
		genre: 'pop',
		stream: 'https://waw01-01.ic.smcdn.pl/2400-1.mp3',
		tile: { initials: 'ESK', from: '#9f1239', to: '#fb7185' },
		description: {
			pl: 'Największe hity i gorące nowości dla młodych słuchaczy.',
			en: 'The biggest hits and hot new releases for younger listeners.'
		}
	},
	{
		id: 'eska-rock',
		name: 'Eska Rock',
		genre: 'rock',
		stream: 'https://waw01-01.ic.smcdn.pl/7203-1.mp3',
		tile: { initials: 'ERK', from: '#450a0a', to: '#dc2626' },
		description: {
			pl: 'Rockowe klasyki i współczesne brzmienia gitarowe.',
			en: 'Rock classics and contemporary guitar music.'
		}
	},
	{
		id: 'vox-fm',
		name: 'VOX FM',
		genre: 'pop',
		stream: 'https://waw01-01.ic.smcdn.pl/5380-1.mp3',
		tile: { initials: 'VOX', from: '#581c87', to: '#a855f7' },
		description: {
			pl: 'Polskie przeboje i muzyka taneczna.',
			en: 'Polish hits and dance music.'
		}
	},
	{
		id: 'radio-wawa',
		name: 'Radio WAWA',
		genre: 'rock',
		stream: 'https://waw01-01.ic.smcdn.pl/4200-1.mp3',
		tile: { initials: 'WWA', from: '#1c1917', to: '#78716c' },
		description: {
			pl: 'Tylko polska muzyka — rock, pop i klasyka rodzimej sceny.',
			en: 'Polish music only — rock, pop and homegrown classics.'
		}
	},

	// ─── Agora ──────────────────────────────────────────────────────────────────
	{
		id: 'zlote-przeboje',
		name: 'Radio Złote Przeboje',
		genre: 'oldies',
		stream: 'https://waw.radiostream.pl/tuba9-1.mp3',
		tile: { initials: 'ZŁP', from: '#854d0e', to: '#fbbf24' },
		description: {
			pl: 'Ponadczasowe przeboje, które zna każdy.',
			en: 'Timeless hits everyone knows.'
		}
	},
	{
		id: 'rock-radio',
		name: 'Rock Radio',
		genre: 'rock',
		stream: 'https://waw.radiostream.pl/tuba10-1.mp3',
		tile: { initials: 'RCK', from: '#292524', to: '#f97316' },
		description: {
			pl: 'Klasyka rocka od lat 60. po dziś.',
			en: 'Classic rock from the 60s to today.'
		}
	},
	{
		id: 'tok-fm',
		name: 'TOK FM',
		genre: 'talk',
		stream: 'https://waw.radiostream.pl/tuba8-1.mp3',
		tile: { initials: 'TOK', from: '#7f1d1d', to: '#f87171' },
		description: {
			pl: 'Radio informacyjne — rozmowy, publicystyka i debata.',
			en: 'All-talk radio — interviews, commentary and debate.'
		}
	},
	{
		id: 'radio-pogoda',
		name: 'Radio Pogoda',
		genre: 'oldies',
		stream: 'https://waw.radiostream.pl/tuba21-1.mp3',
		tile: { initials: 'POG', from: '#0369a1', to: '#7dd3fc' },
		description: {
			pl: 'Polskie przeboje w pogodnym, nostalgicznym wydaniu.',
			en: 'Polish classics with a warm, nostalgic feel.'
		}
	},

	// ─── Open FM (Agora) ────────────────────────────────────────────────────────
	{
		id: 'open-top40',
		name: 'Open FM — Top 40',
		genre: 'pop',
		stream: 'https://stream.open.fm/128',
		tile: { initials: 'T40', from: '#1d4ed8', to: '#60a5fa' },
		description: {
			pl: 'Czterdzieści najczęściej granych utworów w kraju.',
			en: "The country's forty most-played tracks."
		}
	},
	{
		id: 'open-polskie',
		name: 'Open FM — Polskie Przeboje',
		genre: 'pop',
		stream: 'https://stream.open.fm/119',
		tile: { initials: 'POL', from: '#b91c1c', to: '#fca5a5' },
		description: {
			pl: 'Wyłącznie polska muzyka rozrywkowa.',
			en: 'Polish popular music, exclusively.'
		}
	},
	{
		id: 'open-club',
		name: 'Open FM — Klubowa',
		genre: 'dance',
		stream: 'https://stream.open.fm/97',
		tile: { initials: 'CLB', from: '#4c1d95', to: '#c084fc' },
		description: {
			pl: 'House, techno i klubowe sety non stop.',
			en: 'House, techno and club sets non-stop.'
		}
	},
	{
		id: 'open-rock',
		name: 'Open FM — Rock',
		genre: 'rock',
		stream: 'https://stream.open.fm/85',
		tile: { initials: 'ORK', from: '#374151', to: '#9ca3af' },
		description: {
			pl: 'Gitarowe granie z całego świata.',
			en: 'Guitar music from around the world.'
		}
	},
	{
		id: 'open-80s',
		name: 'Open FM — 80s',
		genre: 'oldies',
		stream: 'https://stream.open.fm/38',
		tile: { initials: '80s', from: '#be185d', to: '#f0abfc' },
		description: {
			pl: 'Dekada syntezatorów i największych hitów.',
			en: 'The decade of synths and stadium-sized hits.'
		}
	},
	{
		id: 'open-jazz',
		name: 'Open FM — Jazz',
		genre: 'classical',
		stream: 'https://stream.open.fm/68',
		tile: { initials: 'JZZ', from: '#3f2d1c', to: '#c79a5b' },
		description: {
			pl: 'Standardy jazzowe i współczesne nagrania.',
			en: 'Jazz standards and contemporary recordings.'
		}
	},

	// ─── Polskie Radio (public broadcaster) ─────────────────────────────────────
	{
		id: 'pr-jedynka',
		name: 'Polskie Radio Jedynka',
		genre: 'talk',
		stream: 'https://stream3.polskieradio.pl:8904/;',
		tile: { initials: 'PR1', from: '#991b1b', to: '#fca5a5' },
		description: {
			pl: 'Pierwszy program Polskiego Radia — informacje i publicystyka.',
			en: "Polish Radio's first channel — news and current affairs."
		}
	},
	{
		id: 'pr-dwojka',
		name: 'Polskie Radio Dwójka',
		genre: 'classical',
		stream: 'https://stream3.polskieradio.pl:8906/;',
		tile: { initials: 'PR2', from: '#164e63', to: '#67e8f9' },
		description: {
			pl: 'Kultura, muzyka poważna i słuchowiska.',
			en: 'Culture, classical music and radio drama.'
		}
	},
	{
		id: 'pr-trojka',
		name: 'Polskie Radio Trójka',
		genre: 'alternative',
		stream: 'https://stream3.polskieradio.pl:8908/;',
		tile: { initials: 'PR3', from: '#14532d', to: '#4ade80' },
		description: {
			pl: 'Legendarna Trójka — muzyka z charakterem i autorskie audycje.',
			en: 'The legendary Trójka — distinctive music and presenter-led shows.'
		}
	},
	{
		id: 'pr-czworka',
		name: 'Polskie Radio Czwórka',
		genre: 'alternative',
		stream: 'https://stream3.polskieradio.pl:8910/;',
		tile: { initials: 'PR4', from: '#4a044e', to: '#e879f9' },
		description: {
			pl: 'Młodzieżowa antena publicznego radia.',
			en: "Public radio's youth-oriented channel."
		}
	},

	// ─── Listener-funded independents ───────────────────────────────────────────
	{
		id: 'radio-357',
		name: 'Radio 357',
		genre: 'alternative',
		stream: 'https://stream.rcs.revma.com/ypqt40u0x1zuv',
		tile: { initials: '357', from: '#0c4a6e', to: '#38bdf8' },
		description: {
			pl: 'Niezależna stacja finansowana przez słuchaczy.',
			en: 'Independent station funded entirely by its listeners.'
		}
	},
	{
		id: 'nowy-swiat',
		name: 'Radio Nowy Świat',
		genre: 'alternative',
		stream: 'https://stream.rcs.revma.com/7mnq8rt7k5zuv',
		tile: { initials: 'RNŚ', from: '#134e4a', to: '#2dd4bf' },
		description: {
			pl: 'Radio bez reklam, tworzone dzięki wsparciu patronów.',
			en: 'Ad-free radio, made possible by its patrons.'
		}
	},
	{
		id: 'radio-kampus',
		name: 'Radio Kampus',
		genre: 'alternative',
		stream: 'https://stream.radiokampus.fm/kampus',
		tile: { initials: 'KMP', from: '#312e81', to: '#818cf8' },
		description: {
			pl: 'Akademickie radio Uniwersytetu Warszawskiego.',
			en: 'The student radio of the University of Warsaw.'
		}
	}
];

export const stationById = new Map(stations.map((s) => [s.id, s]));
