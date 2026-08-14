<script lang="ts">
	import { base } from '$app/paths';
	import { PUBLIC_SITE_URL } from '$env/static/public';
	import Hero from '$lib/components/Hero.svelte';
	import SearchFilter from '$lib/components/SearchFilter.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import StationGrid from '$lib/components/StationGrid.svelte';
	import { stations } from '$lib/data/stations';
	import { fold } from '$lib/search';
	import { favorites } from '$lib/state/favorites.svelte';
	import { filters } from '$lib/state/filters.svelte';
	import { locale } from '$lib/state/locale.svelte';

	const t = $derived(locale.t);
	const canonical = `${PUBLIC_SITE_URL}${base}/`;

	const visible = $derived.by(() => {
		const query = fold(filters.query.trim());

		return stations.filter((station) => {
			if (filters.favoritesOnly && !favorites.has(station.id)) return false;
			if (filters.genre !== null && station.genre !== filters.genre) return false;
			if (query === '') return true;
			return (
				fold(station.name).includes(query) ||
				fold(station.description[locale.current]).includes(query)
			);
		});
	});

	// Favorites float to the top; everything else keeps catalogue order.
	const ordered = $derived(
		[...visible].sort((a, b) => Number(favorites.has(b.id)) - Number(favorites.has(a.id)))
	);
</script>

<svelte:head>
	<title>RadioHub — {t.tagline}</title>
	<meta name="description" content={t.aboutBody} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="RadioHub — {t.tagline}" />
	<meta property="og:description" content={t.aboutBody} />
	<meta property="og:url" content={canonical} />
	<meta name="twitter:card" content="summary" />
</svelte:head>

<div class="shell">
	<Hero />
</div>

<div class="sticky-wrap">
	<div class="shell">
		<SearchFilter shown={ordered.length} total={stations.length} />
	</div>
</div>

<div class="shell" id="stations">
	<StationGrid stations={ordered} />
</div>

<SiteFooter />

<style>
	/* Spans the viewport so the blurred background reaches the edges, while the
	   contents inside stay aligned to the page gutter. */
	.sticky-wrap {
		position: sticky;
		top: 0;
		z-index: 20;
		background: var(--glass);
		backdrop-filter: blur(14px);
		border-bottom: 1px solid var(--border);
	}
</style>
