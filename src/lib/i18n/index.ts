import type { Locale } from '$lib/types';
import type { Messages } from './messages';
import { pl } from './pl';
import { en } from './en';

export type { Messages };

export const LOCALES: Locale[] = ['pl', 'en'];

export const dictionaries: Record<Locale, Messages> = { pl, en };

export const DEFAULT_LOCALE: Locale = 'pl';

export function isLocale(value: unknown): value is Locale {
	return value === 'pl' || value === 'en';
}
