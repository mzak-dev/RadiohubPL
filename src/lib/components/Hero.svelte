<script lang="ts">
	import { base } from '$app/paths';
	import { locale } from '$lib/state/locale.svelte';
	import { stations } from '$lib/data/stations';

	const t = $derived(locale.t);
</script>

<section class="hero" style="--bg-img: url('{base}/img/intro-bg.jpg')">
	<div class="shell inner">
		<p class="eyebrow">{stations.length} {locale.current === 'pl' ? 'stacji' : 'stations'}</p>
		<h1>{t.heroTitle}</h1>
		<p class="sub">{t.heroSubtitle}</p>
		<a class="cta" href="#stations">{t.heroCta}</a>
	</div>
</section>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		border-radius: var(--radius-lg);
		margin-bottom: 0.5rem;
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -2;
		background-image: var(--bg-img);
		background-size: cover;
		background-position: center;
		transform: scale(1.05);
		filter: saturate(0.6);
	}

	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(
			180deg,
			rgb(4 8 7 / 55%) 0%,
			rgb(4 8 7 / 78%) 60%,
			rgb(4 8 7 / 92%) 100%
		);
	}

	.inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.6rem;
		padding-block: clamp(2.5rem, 1rem + 8vw, 5rem);
		color: #f2f8f5;
	}

	.eyebrow {
		padding: 0.25rem 0.7rem;
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		border-radius: 999px;
		background: rgb(66 220 163 / 16%);
		color: var(--mint-300);
	}

	h1 {
		max-width: 18ch;
		font-size: clamp(1.9rem, 1rem + 4.5vw, 3.4rem);
	}

	.sub {
		max-width: 46ch;
		font-size: clamp(0.95rem, 0.9rem + 0.4vw, 1.1rem);
		color: rgb(242 248 245 / 78%);
	}

	.cta {
		margin-top: 0.7rem;
		padding: 0.65rem 1.4rem;
		font-size: 0.9rem;
		font-weight: 600;
		text-decoration: none;
		border-radius: 999px;
		background: var(--mint-500);
		color: #05130d;
		transition: transform var(--speed) var(--ease);
	}

	.cta:hover {
		transform: translateY(-2px);
	}
</style>
