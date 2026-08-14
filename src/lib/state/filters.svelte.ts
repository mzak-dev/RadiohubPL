import type { Genre } from '$lib/types';

class Filters {
	query = $state('');
	genre = $state<Genre | null>(null);
	favoritesOnly = $state(false);

	get isActive(): boolean {
		return this.query.trim() !== '' || this.genre !== null || this.favoritesOnly;
	}

	setGenre(genre: Genre | null): void {
		// Clicking the active chip clears it, so the filter row doubles as its own reset.
		this.genre = this.genre === genre ? null : genre;
	}

	reset(): void {
		this.query = '';
		this.genre = null;
		this.favoritesOnly = false;
	}
}

export const filters = new Filters();
