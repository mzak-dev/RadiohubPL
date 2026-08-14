import type { Genre } from '$lib/types';

/**
 * The message contract. Both locales are typed against this, so adding a key
 * without translating it is a compile error rather than a blank string at runtime.
 */
export interface Messages {
	brand: string;
	tagline: string;
	heroTitle: string;
	heroSubtitle: string;
	heroCta: string;

	searchLabel: string;
	searchPlaceholder: string;
	clearSearch: string;
	genreAll: string;
	genres: Record<Genre, string>;
	onlyFavorites: string;
	resultCount: (shown: number, total: number) => string;
	emptyTitle: string;
	emptyBody: string;
	resetFilters: string;

	play: (station: string) => string;
	pause: (station: string) => string;
	retry: string;
	stop: string;
	addFavorite: (station: string) => string;
	removeFavorite: (station: string) => string;

	nowPlaying: string;
	statusIdle: string;
	statusConnecting: string;
	statusPlaying: string;
	statusError: string;
	errorHint: string;

	volume: string;
	mute: string;
	unmute: string;

	themeToggle: string;
	localeToggle: string;

	aboutTitle: string;
	aboutBody: string;
	share: string;
	shareCopied: string;
	footerNote: string;
}
