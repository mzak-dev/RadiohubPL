import type { Messages } from './messages';

export const pl: Messages = {
	brand: 'RadioHub',
	tagline: 'Polskie radio online',
	heroTitle: 'Wszystkie polskie stacje w jednym miejscu',
	heroSubtitle: 'Słuchaj za darmo, bez rejestracji, przez całą dobę.',
	heroCta: 'Przeglądaj stacje',

	searchLabel: 'Szukaj stacji',
	searchPlaceholder: 'Nazwa stacji…',
	clearSearch: 'Wyczyść wyszukiwanie',
	genreAll: 'Wszystkie',
	genres: {
		pop: 'Pop',
		rock: 'Rock',
		dance: 'Dance',
		talk: 'Informacyjne',
		classical: 'Klasyczne i jazz',
		alternative: 'Alternatywne',
		oldies: 'Przeboje'
	},
	onlyFavorites: 'Tylko ulubione',
	resultCount: (shown, total) => `${shown} z ${total} stacji`,
	emptyTitle: 'Brak wyników',
	emptyBody: 'Żadna stacja nie pasuje do wybranych filtrów.',
	resetFilters: 'Wyczyść filtry',

	play: (station) => `Włącz ${station}`,
	pause: (station) => `Zatrzymaj ${station}`,
	retry: 'Spróbuj ponownie',
	stop: 'Zatrzymaj odtwarzanie',
	addFavorite: (station) => `Dodaj ${station} do ulubionych`,
	removeFavorite: (station) => `Usuń ${station} z ulubionych`,

	nowPlaying: 'Teraz gra',
	statusIdle: 'Gotowe',
	statusConnecting: 'Łączenie…',
	statusPlaying: 'Odtwarzanie',
	statusError: 'Stacja niedostępna',
	errorHint: 'Nie udało się połączyć ze strumieniem. Nadawca mógł zmienić adres.',

	volume: 'Głośność',
	mute: 'Wycisz',
	unmute: 'Włącz dźwięk',

	themeToggle: 'Zmień motyw',
	localeToggle: 'Change language to English',

	aboutTitle: 'O projekcie',
	aboutBody:
		'RadioHub zbiera polskie stacje radiowe w jednym miejscu. Bez reklam, bez kont, bez śledzenia — po prostu włącz i słuchaj.',
	share: 'Udostępnij',
	shareCopied: 'Skopiowano link',
	footerNote: 'Zrobione z ❤️ przez Mateusza Żaka'
};
