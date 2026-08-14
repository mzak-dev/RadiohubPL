<script lang="ts">
	import { GENRES } from '$lib/data/stations';
	import { filters } from '$lib/state/filters.svelte';
	import { locale } from '$lib/state/locale.svelte';

	const t = $derived(locale.t);
</script>

<div class="chips" role="group" aria-label={t.searchLabel}>
	<button class="chip" class:on={filters.genre === null} onclick={() => filters.setGenre(null)}>
		{t.genreAll}
	</button>
	{#each GENRES as genre (genre)}
		<button
			class="chip"
			class:on={filters.genre === genre}
			aria-pressed={filters.genre === genre}
			onclick={() => filters.setGenre(genre)}
		>
			{t.genres[genre]}
		</button>
	{/each}
</div>

<style>
	.chips {
		display: flex;
		gap: 0.4rem;
		overflow-x: auto;
		padding-bottom: 0.2rem;
		scrollbar-width: thin;
	}

	.chip {
		flex: 0 0 auto;
		padding: 0.4rem 0.85rem;
		font-size: 0.83rem;
		font-weight: 500;
		white-space: nowrap;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: var(--surface);
		color: var(--text-dim);
		transition:
			color var(--speed) var(--ease),
			background var(--speed) var(--ease),
			border-color var(--speed) var(--ease);
	}

	.chip:hover {
		color: var(--text);
		border-color: var(--border-strong);
	}

	.chip.on {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--accent-text);
	}
</style>
