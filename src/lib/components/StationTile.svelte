<script lang="ts">
	import type { Station } from '$lib/types';

	interface Props {
		station: Station;
		size?: 'md' | 'sm';
	}

	const { station, size = 'md' }: Props = $props();
</script>

{#if station.logo}
	<img class="tile {size}" src={station.logo} alt="" width="200" height="200" loading="lazy" />
{:else}
	<div
		class="tile {size}"
		style="--from:{station.tile.from}; --to:{station.tile.to}"
		aria-hidden="true"
	>
		<span>{station.tile.initials}</span>
	</div>
{/if}

<style>
	.tile {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		width: 100%;
		border-radius: var(--radius);
		background-image: linear-gradient(145deg, var(--from), var(--to));
		object-fit: cover;
		user-select: none;
	}

	.tile span {
		font-size: clamp(1.5rem, 1rem + 3vw, 2.5rem);
		font-weight: 700;
		letter-spacing: 0.02em;
		color: rgb(255 255 255 / 96%);
		text-shadow: 0 1px 10px rgb(0 0 0 / 35%);
	}

	.tile.sm {
		width: 3.25rem;
		border-radius: var(--radius-sm);
	}

	.tile.sm span {
		font-size: 0.8rem;
	}
</style>
