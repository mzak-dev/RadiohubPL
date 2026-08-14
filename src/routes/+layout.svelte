<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import NowPlayingBar from '$lib/components/NowPlayingBar.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import { stationById } from '$lib/data/stations';
	import { locale } from '$lib/state/locale.svelte';
	import { player } from '$lib/state/player.svelte';
	import { theme } from '$lib/state/theme.svelte';

	const { children }: { children: Snippet } = $props();

	onMount(() => {
		// Runs after hydration: reading stored preferences during the first render would
		// disagree with the prerendered HTML.
		theme.init();
		locale.init();
		player.restoreLastStation((id) => stationById.get(id));
	});
</script>

<SiteHeader />

<main>
	{@render children()}
</main>

<NowPlayingBar />
