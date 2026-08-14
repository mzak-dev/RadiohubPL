import { browser } from '$app/environment';
import type { PlayerStatus, Station } from '$lib/types';
import { readJSON, writeJSON } from './storage';

/**
 * A live stream is an infinite response: it never fires `loadedmetadata` or
 * `canplaythrough` the way a file does. Without a timeout, an unreachable host
 * leaves the UI on "connecting" forever, which is exactly how the old site failed
 * silently. This is the ceiling on how long we will wait before calling it dead.
 */
const CONNECT_TIMEOUT_MS = 8000;

const VOLUME_KEY = 'radiohub:volume';
const MUTED_KEY = 'radiohub:muted';
const LAST_STATION_KEY = 'radiohub:last-station';

class Player {
	station = $state<Station | null>(null);
	status = $state<PlayerStatus>('idle');
	volume = $state<number>(readJSON(VOLUME_KEY, 0.8));
	muted = $state<boolean>(readJSON(MUTED_KEY, false));

	#audio: HTMLAudioElement | null = null;
	#watchdog: ReturnType<typeof setTimeout> | null = null;

	get isActive(): boolean {
		return this.status === 'connecting' || this.status === 'playing';
	}

	isCurrent(station: Station): boolean {
		return this.station?.id === station.id;
	}

	/** The station last selected in a previous visit — selection only, never auto-played. */
	restoreLastStation(lookup: (id: string) => Station | undefined): void {
		const id = readJSON<string | null>(LAST_STATION_KEY, null);
		if (!id) return;
		const station = lookup(id);
		if (station) this.station = station;
	}

	#ensureAudio(): HTMLAudioElement | null {
		if (!browser) return null;
		if (this.#audio) return this.#audio;

		const audio = new Audio();
		audio.preload = 'none';
		// Deliberately NOT setting crossOrigin: plain playback does not need CORS, and
		// requesting it would break every broadcaster that omits the header.
		audio.volume = this.volume;
		audio.muted = this.muted;

		audio.addEventListener('playing', () => {
			this.#clearWatchdog();
			this.status = 'playing';
		});
		audio.addEventListener('error', () => this.#fail());
		audio.addEventListener('stalled', () => {
			// Only meaningful while connecting; live streams emit spurious stalls once playing.
			if (this.status === 'connecting') this.#fail();
		});
		audio.addEventListener('ended', () => this.#fail());

		this.#audio = audio;
		return audio;
	}

	#clearWatchdog(): void {
		if (this.#watchdog !== null) {
			clearTimeout(this.#watchdog);
			this.#watchdog = null;
		}
	}

	#fail(): void {
		this.#clearWatchdog();
		this.#audio?.pause();
		this.status = 'error';
	}

	async play(station: Station): Promise<void> {
		const audio = this.#ensureAudio();
		if (!audio) return;

		// Clear first: a stale timer from the previous attempt would otherwise fire
		// mid-playback and kill a perfectly healthy stream.
		this.#clearWatchdog();

		if (this.station?.id !== station.id) {
			audio.pause();
			audio.src = station.stream;
			// load() aborts the previous stream instead of leaving it buffering in the background.
			audio.load();
			this.station = station;
			writeJSON(LAST_STATION_KEY, station.id);
		}

		this.status = 'connecting';
		this.#watchdog = setTimeout(() => {
			if (this.status === 'connecting') this.#fail();
		}, CONNECT_TIMEOUT_MS);

		try {
			// Must originate from a user gesture — browsers reject autoplay with sound.
			await audio.play();
		} catch {
			this.#fail();
		}
	}

	pause(): void {
		this.#clearWatchdog();
		this.#audio?.pause();
		if (this.status !== 'error') this.status = 'idle';
	}

	stop(): void {
		this.#clearWatchdog();
		if (this.#audio) {
			this.#audio.pause();
			this.#audio.removeAttribute('src');
			this.#audio.load();
		}
		this.station = null;
		this.status = 'idle';
	}

	toggle(station: Station): void {
		if (this.isCurrent(station) && this.isActive) {
			this.pause();
		} else {
			void this.play(station);
		}
	}

	retry(): void {
		if (this.station) {
			const station = this.station;
			// Force a full reload rather than resuming a socket the server already dropped.
			this.station = null;
			void this.play(station);
		}
	}

	setVolume(value: number): void {
		this.volume = Math.min(1, Math.max(0, value));
		if (this.#audio) this.#audio.volume = this.volume;
		if (this.volume > 0 && this.muted) this.setMuted(false);
		writeJSON(VOLUME_KEY, this.volume);
	}

	setMuted(value: boolean): void {
		this.muted = value;
		if (this.#audio) this.#audio.muted = value;
		writeJSON(MUTED_KEY, value);
	}

	toggleMuted(): void {
		this.setMuted(!this.muted);
	}
}

export const player = new Player();
