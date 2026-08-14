<script lang="ts">
	import GenreChips from './GenreChips.svelte';
	import Icon from './Icon.svelte';
	import { favorites } from '$lib/state/favorites.svelte';
	import { filters } from '$lib/state/filters.svelte';
	import { locale } from '$lib/state/locale.svelte';

	interface Props {
		shown: number;
		total: number;
	}

	const { shown, total }: Props = $props();
	const t = $derived(locale.t);
</script>

<div class="bar">
	<div class="row">
		<div class="search">
			<span class="icon"><Icon name="search" size={18} /></span>
			<input
				type="search"
				value={filters.query}
				oninput={(e) => (filters.query = e.currentTarget.value)}
				placeholder={t.searchPlaceholder}
				aria-label={t.searchLabel}
			/>
			{#if filters.query}
				<button class="clear" onclick={() => (filters.query = '')} aria-label={t.clearSearch}>
					<Icon name="close" size={15} />
				</button>
			{/if}
		</div>

		<button
			class="favs"
			class:on={filters.favoritesOnly}
			aria-pressed={filters.favoritesOnly}
			onclick={() => (filters.favoritesOnly = !filters.favoritesOnly)}
		>
			<Icon name={filters.favoritesOnly ? 'heart-filled' : 'heart'} size={16} />
			<span>{t.onlyFavorites}</span>
			{#if favorites.count > 0}<small>{favorites.count}</small>{/if}
		</button>
	</div>

	<div class="row">
		<GenreChips />
		<p class="count">{t.resultCount(shown, total)}</p>
	</div>
</div>

<style>
	/* Sticky positioning and the glass background live on the full-bleed wrapper in
	   +page.svelte so the blur reaches the viewport edges; this stays pure layout. */
	.bar {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		padding: 0.9rem 0 0.8rem;
	}

	.row {
		display: flex;
		align-items: center;
		gap: 0.7rem;
	}

	.row:last-child {
		justify-content: space-between;
		min-width: 0;
	}

	.search {
		position: relative;
		flex: 1;
		display: flex;
		align-items: center;
	}

	.icon {
		position: absolute;
		left: 0.75rem;
		display: grid;
		color: var(--text-dim);
		pointer-events: none;
	}

	input {
		width: 100%;
		padding: 0.6rem 2.2rem;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: var(--surface);
		font-size: 0.9rem;
	}

	input::-webkit-search-cancel-button {
		display: none;
	}

	.clear {
		position: absolute;
		right: 0.6rem;
		display: grid;
		place-items: center;
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		color: var(--text-dim);
	}

	.clear:hover {
		color: var(--text);
		background: var(--surface-hover);
	}

	.favs {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		flex: 0 0 auto;
		padding: 0.55rem 0.9rem;
		font-size: 0.83rem;
		font-weight: 500;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: var(--surface);
		color: var(--text-dim);
	}

	.favs:hover {
		color: var(--text);
		border-color: var(--border-strong);
	}

	.favs.on {
		color: var(--text);
		border-color: #fb7185;
	}

	.favs.on :global(svg) {
		color: #fb7185;
	}

	.favs small {
		padding: 0.05rem 0.35rem;
		font-size: 0.72rem;
		border-radius: 999px;
		background: var(--surface-hover);
	}

	.count {
		flex: 0 0 auto;
		font-size: 0.78rem;
		color: var(--text-dim);
		font-variant-numeric: tabular-nums;
	}

	@media (max-width: 34rem) {
		.favs span {
			display: none;
		}

		.count {
			display: none;
		}
	}
</style>
