import { browser } from '$app/environment';
import { writeJSON } from './storage';

export type Theme = 'dark' | 'light';

export const THEME_KEY = 'radiohub:theme';

class ThemeState {
	/**
	 * Starts at the prerendered default. The real value is applied before first paint
	 * by the inline script in app.html; init() then syncs this rune to whatever that
	 * script decided, so the toggle button never disagrees with the page.
	 */
	current = $state<Theme>('dark');

	init(): void {
		if (!browser) return;
		const applied = document.documentElement.dataset.theme;
		this.current = applied === 'light' ? 'light' : 'dark';
	}

	#apply(theme: Theme): void {
		this.current = theme;
		if (!browser) return;
		document.documentElement.dataset.theme = theme;
		document.documentElement.style.colorScheme = theme;
	}

	toggle(): void {
		const next: Theme = this.current === 'dark' ? 'light' : 'dark';
		this.#apply(next);
		writeJSON(THEME_KEY, next);
	}
}

export const theme = new ThemeState();
