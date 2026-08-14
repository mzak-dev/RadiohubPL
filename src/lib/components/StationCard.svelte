<script lang="ts">
	import Icon from './Icon.svelte';
	import StationTile from './StationTile.svelte';
	import { favorites } from '$lib/state/favorites.svelte';
	import { locale } from '$lib/state/locale.svelte';
	import { player } from '$lib/state/player.svelte';
	import type { Station } from '$lib/types';

	interface Props {
		station: Station;
	}

	const { station }: Props = $props();

	const t = $derived(locale.t);
	const isCurrent = $derived(player.isCurrent(station));
	const isPlaying = $derived(isCurrent && player.status === 'playing');
	const isConnecting = $derived(isCurrent && player.status === 'connecting');
	const isError = $derived(isCurrent && player.status === 'error');
	const isFavorite = $derived(favorites.has(station.id));
</script>

<article class="card" class:current={isCurrent} class:error={isError}>
	<button
		class="art"
		onclick={() => player.toggle(station)}
		aria-label={isPlaying ? t.pause(station.name) : t.play(station.name)}
	>
		<StationTile {station} />
		<span class="overlay" class:visible={isCurrent}>
			{#if isConnecting}
				<span class="spinner"></span>
			{:else if isError}
				<Icon name="alert" size={26} />
			{:else if isPlaying}
				<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>
			{:else}
				<Icon name="play" size={26} />
			{/if}
		</span>
	</button>

	<button
		class="fav"
		class:on={isFavorite}
		onclick={() => favorites.toggle(station.id)}
		aria-label={isFavorite ? t.removeFavorite(station.name) : t.addFavorite(station.name)}
		aria-pressed={isFavorite}
	>
		<Icon name={isFavorite ? 'heart-filled' : 'heart'} size={17} />
	</button>

	<div class="meta">
		<h3>{station.name}</h3>
		<p class="genre">{t.genres[station.genre]}</p>
		{#if isError}
			<p class="status">{t.statusError}</p>
		{/if}
	</div>
</article>

<style>
	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		padding: 0.7rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background: var(--surface);
		transition:
			border-color var(--speed) var(--ease),
			background var(--speed) var(--ease),
			transform var(--speed) var(--ease);
	}

	.card:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
		transform: translateY(-2px);
	}

	.card.current {
		border-color: var(--accent);
	}

	.card.error {
		border-color: color-mix(in srgb, #ef4444 60%, var(--border));
	}

	.art {
		position: relative;
		display: block;
		padding: 0;
		border-radius: var(--radius);
	}

	.overlay {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		border-radius: var(--radius);
		background: rgb(0 0 0 / 45%);
		color: #fff;
		opacity: 0;
		transition: opacity var(--speed) var(--ease);
	}

	.art:hover .overlay,
	.art:focus-visible .overlay,
	.overlay.visible {
		opacity: 1;
	}

	.fav {
		position: absolute;
		top: 1.1rem;
		right: 1.1rem;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: rgb(0 0 0 / 45%);
		color: #fff;
		backdrop-filter: blur(6px);
		transition:
			color var(--speed) var(--ease),
			background var(--speed) var(--ease);
	}

	.fav:hover {
		background: rgb(0 0 0 / 65%);
	}

	.fav.on {
		color: #fb7185;
	}

	.meta {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding-inline: 0.2rem;
	}

	.meta h3 {
		font-size: 0.95rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.genre {
		font-size: 0.78rem;
		color: var(--text-dim);
	}

	.status {
		font-size: 0.75rem;
		font-weight: 500;
		color: #f87171;
	}

	.spinner {
		width: 22px;
		height: 22px;
		border: 2px solid rgb(255 255 255 / 30%);
		border-top-color: #fff;
		border-radius: 50%;
		animation: spin 700ms linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(1turn);
		}
	}

	.bars {
		display: flex;
		align-items: flex-end;
		gap: 3px;
		height: 20px;
	}

	.bars i {
		width: 3px;
		background: #fff;
		border-radius: 2px;
		animation: pulse 900ms ease-in-out infinite;
	}

	.bars i:nth-child(2) {
		animation-delay: 150ms;
	}

	.bars i:nth-child(3) {
		animation-delay: 300ms;
	}

	@keyframes pulse {
		0%,
		100% {
			height: 6px;
		}
		50% {
			height: 20px;
		}
	}

	/* Motion is the only cue the animated bars carry, so give the reduced-motion
	   path a static equivalent rather than three frozen slivers. */
	@media (prefers-reduced-motion: reduce) {
		.bars i {
			height: 14px;
		}
	}
</style>
