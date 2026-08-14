import { browser } from '$app/environment';
import { DEFAULT_LOCALE, dictionaries, isLocale } from '$lib/i18n';
import type { Messages } from '$lib/i18n';
import type { Locale } from '$lib/types';
import { readJSON, writeJSON } from './storage';

const KEY = 'radiohub:locale';

class LocaleState {
	/**
	 * Initialised to the prerendered locale rather than to localStorage — reading storage
	 * here would make the first client render disagree with the prerendered HTML and
	 * produce a hydration mismatch. init() runs after mount instead.
	 */
	current = $state<Locale>(DEFAULT_LOCALE);

	get t(): Messages {
		return dictionaries[this.current];
	}

	init(): void {
		if (!browser) return;
		const stored = readJSON<unknown>(KEY, null);
		if (isLocale(stored)) {
			this.set(stored);
			return;
		}
		// No stored preference: follow the browser, but only away from the default.
		if (!navigator.language.toLowerCase().startsWith('pl')) this.set('en');
	}

	set(locale: Locale): void {
		this.current = locale;
		if (browser) document.documentElement.lang = locale;
		writeJSON(KEY, locale);
	}

	toggle(): void {
		this.set(this.current === 'pl' ? 'en' : 'pl');
	}
}

export const locale = new LocaleState();
