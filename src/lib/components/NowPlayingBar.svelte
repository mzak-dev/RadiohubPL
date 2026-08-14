<script lang="ts">
	import Icon from './Icon.svelte';
	import StationTile from './StationTile.svelte';
	import { locale } from '$lib/state/locale.svelte';
	import { player } from '$lib/state/player.svelte';

	const t = $derived(locale.t);
	const station = $derived(player.station);

	const statusText = $derived(
		player.status === 'playing'
			? t.statusPlaying
			: player.status === 'connecting'
				? t.statusConnecting
				: player.status === 'error'
					? t.statusError
					: t.statusIdle
	);
</script>

<!--
  Player state is announced, not just coloured: replacing native <audio controls> with
  custom buttons removes the screen-reader affordances the browser gave for free.
-->
<p class="visually-hidden" role="status" aria-live="polite">
	{station ? `${station.name} — ${statusText}` : ''}
</p>

<!-- A landmark so screen-reader and keyboard users can jump straight to the player
     instead of tabbing past every station card to reach it. -->
<div class="bar" class:empty={!station} role="region" aria-label={t.nowPlaying}>
	<div class="shell inner">
		{#if station}
			<div class="now">
				<div class="art"><StationTile {station} size="sm" /></div>
				<div class="text">
					<p class="name">{station.name}</p>
					<p class="status" class:err={player.status === 'error'}>
						{statusText}
					</p>
				</div>
			</div>

			<div class="controls">
				{#if player.status === 'error'}
					<button class="primary" onclick={() => player.retry()} aria-label={t.retry}>
						<Icon name="retry" size={20} />
					</button>
				{:else}
					<button
						class="primary"
						onclick={() => player.toggle(station)}
						aria-label={player.isActive ? t.pause(station.name) : t.play(station.name)}
					>
						<Icon name={player.isActive ? 'pause' : 'play'} size={20} />
					</button>
				{/if}

				<div class="volume">
					<button
						onclick={() => player.toggleMuted()}
						aria-label={player.muted ? t.unmute : t.mute}
						aria-pressed={player.muted}
					>
						<Icon name={player.muted ? 'volume-muted' : 'volume'} size={19} />
					</button>
					<input
						type="range"
						min="0"
						max="1"
						step="0.01"
						value={player.muted ? 0 : player.volume}
						oninput={(e) => player.setVolume(e.currentTarget.valueAsNumber)}
						aria-label={t.volume}
					/>
				</div>

				<button class="ghost" onclick={() => player.stop()} aria-label={t.stop}>
					<Icon name="close" size={18} />
				</button>
			</div>
		{:else}
			<p class="idle"><Icon name="radio" size={18} /> <span>{t.heroCta}</span></p>
		{/if}
	</div>
</div>

<style>
	.bar {
		position: fixed;
		inset-inline: 0;
		bottom: 0;
		z-index: 40;
		min-height: var(--player-height);
		padding-bottom: env(safe-area-inset-bottom);
		background: var(--glass);
		backdrop-filter: blur(18px);
		border-top: 1px solid var(--border);
		box-shadow: var(--shadow);
	}

	.inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-height: var(--player-height);
	}

	.now {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-width: 0;
	}

	.art {
		flex: 0 0 auto;
		width: 3.25rem;
	}

	.text {
		min-width: 0;
	}

	.name {
		font-weight: 600;
		font-size: 0.92rem;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.status {
		font-size: 0.78rem;
		color: var(--text-dim);
	}

	.status.err {
		color: #f87171;
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.primary {
		display: grid;
		place-items: center;
		width: 2.85rem;
		height: 2.85rem;
		border-radius: 50%;
		background: var(--accent);
		color: var(--accent-text);
		transition: transform var(--speed) var(--ease);
	}

	.primary:hover {
		transform: scale(1.06);
	}

	.volume {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		color: var(--text-dim);
	}

	.volume button:hover {
		color: var(--text);
	}

	input[type='range'] {
		width: 7rem;
		accent-color: var(--accent);
	}

	.ghost {
		display: grid;
		place-items: center;
		width: 2.1rem;
		height: 2.1rem;
		border-radius: 50%;
		color: var(--text-dim);
	}

	.ghost:hover {
		color: var(--text);
		background: var(--surface-hover);
	}

	.idle {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.86rem;
		color: var(--text-dim);
	}

	@media (max-width: 40rem) {
		.volume input {
			display: none;
		}
	}
</style>
