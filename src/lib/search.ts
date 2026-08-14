/**
 * Diacritic-insensitive folding so "zlote" finds "Złote Przeboje" and "trojka"
 * finds "Trójka".
 *
 * NFD decomposition handles ą ć ę ń ó ś ź ż, but "ł" (U+0142) has no canonical
 * decomposition and survives the combining-mark strip untouched — it needs an
 * explicit rule, which is exactly the case a generic deburr would miss.
 */
const COMBINING_MARKS = /[\u0300-\u036f]/g;

export function fold(value: string): string {
	return value
		.normalize('NFD')
		.replace(COMBINING_MARKS, '')
		.replace(/Ł/g, 'L')
		.replace(/ł/g, 'l')
		.toLowerCase();
}
