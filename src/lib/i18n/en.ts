import type { Messages } from './messages';

export const en: Messages = {
	brand: 'RadioHub',
	tagline: 'Polish radio online',
	heroTitle: 'Every Polish radio station in one place',
	heroSubtitle: 'Listen free, no sign-up, around the clock.',
	heroCta: 'Browse stations',

	searchLabel: 'Search stations',
	searchPlaceholder: 'Station name…',
	clearSearch: 'Clear search',
	genreAll: 'All',
	genres: {
		pop: 'Pop',
		rock: 'Rock',
		dance: 'Dance',
		talk: 'News & talk',
		classical: 'Classical & jazz',
		alternative: 'Alternative',
		oldies: 'Classic hits'
	},
	onlyFavorites: 'Favorites only',
	resultCount: (shown, total) => `${shown} of ${total} stations`,
	emptyTitle: 'No results',
	emptyBody: 'No station matches the selected filters.',
	resetFilters: 'Clear filters',

	play: (station) => `Play ${station}`,
	pause: (station) => `Pause ${station}`,
	retry: 'Try again',
	stop: 'Stop playback',
	addFavorite: (station) => `Add ${station} to favorites`,
	removeFavorite: (station) => `Remove ${station} from favorites`,

	nowPlaying: 'Now playing',
	statusIdle: 'Ready',
	statusConnecting: 'Connecting…',
	statusPlaying: 'Playing',
	statusError: 'Station unavailable',
	errorHint: 'Could not connect to the stream. The broadcaster may have changed its address.',

	volume: 'Volume',
	mute: 'Mute',
	unmute: 'Unmute',

	themeToggle: 'Toggle theme',
	localeToggle: 'Zmień język na polski',

	aboutTitle: 'About',
	aboutBody:
		'RadioHub gathers Polish radio stations in one place. No ads, no accounts, no tracking — just press play.',
	share: 'Share',
	shareCopied: 'Link copied',
	footerNote: 'Made with ❤️ by Mateusz Żak'
};
