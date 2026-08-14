<script lang="ts">
	import StationCard from './StationCard.svelte';
	import { filters } from '$lib/state/filters.svelte';
	import { locale } from '$lib/state/locale.svelte';
	import type { Station } from '$lib/types';

	interface Props {
		stations: Station[];
	}

	const { stations }: Props = $props();
	const t = $derived(locale.t);
</script>

{#if stations.length > 0}
	<div class="grid">
		{#each stations as station (station.id)}
			<StationCard {station} />
		{/each}
	</div>
{:else}
	<div class="empty">
		<h2>{t.emptyTitle}</h2>
		<p>{t.emptyBody}</p>
		<button onclick={() => filters.reset()}>{t.resetFilters}</button>
	</div>
{/if}

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 12.5rem), 1fr));
		gap: 1rem;
		padding-block: 1.5rem 3rem;
	}

	.empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		padding: 5rem 1rem;
		text-align: center;
	}

	.empty h2 {
		font-size: 1.15rem;
	}

	.empty p {
		color: var(--text-dim);
		font-size: 0.9rem;
	}

	.empty button {
		margin-top: 0.8rem;
		padding: 0.55rem 1.1rem;
		font-size: 0.85rem;
		font-weight: 500;
		border-radius: 999px;
		background: var(--accent);
		color: var(--accent-text);
	}
</style>
