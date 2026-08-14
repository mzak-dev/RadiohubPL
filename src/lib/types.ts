export type Locale = 'pl' | 'en';

export type Genre =
	| 'pop'
	| 'rock'
	| 'dance'
	| 'talk'
	| 'classical'
	| 'alternative'
	| 'oldies';

/**
 * Artwork is generated from data rather than fetched: a monogram over a two-stop
 * gradient in the station's brand colours. No external requests, nothing to rot,
 * and it still works offline once the PWA shell is cached.
 */
export interface StationTile {
	initials: string;
	from: string;
	to: string;
}

export interface Station {
	id: string;
	name: string;
	genre: Genre;
	/** Live stream endpoint. See the provenance note at the top of data/stations.ts. */
	stream: string;
	tile: StationTile;
	/** Optional override — drop a file in static/img/stations/ and point at it. */
	logo?: string;
	description: Record<Locale, string>;
}

export type PlayerStatus = 'idle' | 'connecting' | 'playing' | 'error';
