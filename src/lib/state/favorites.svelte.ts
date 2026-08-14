import { readJSON, writeJSON } from './storage';

const KEY = 'radiohub:favorites';

class Favorites {
	#ids = $state<string[]>(readJSON<string[]>(KEY, []));

	get ids(): string[] {
		return this.#ids;
	}

	get count(): number {
		return this.#ids.length;
	}

	has(id: string): boolean {
		return this.#ids.includes(id);
	}

	toggle(id: string): void {
		this.#ids = this.has(id) ? this.#ids.filter((x) => x !== id) : [...this.#ids, id];
		writeJSON(KEY, this.#ids);
	}
}

export const favorites = new Favorites();
