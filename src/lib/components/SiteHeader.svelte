<script lang="ts">
	import Icon from './Icon.svelte';
	import { locale } from '$lib/state/locale.svelte';
	import { theme } from '$lib/state/theme.svelte';

	const t = $derived(locale.t);
</script>

<header class="shell bar">
	<a class="brand" href="#stations">
		<span class="mark"><Icon name="radio" size={18} /></span>
		<span class="names">
			<strong>{t.brand}</strong>
			<small>{t.tagline}</small>
		</span>
	</a>

	<div class="actions">
		<button class="lang" onclick={() => locale.toggle()} aria-label={t.localeToggle}>
			{locale.current === 'pl' ? 'EN' : 'PL'}
		</button>
		<button onclick={() => theme.toggle()} aria-label={t.themeToggle}>
			<Icon name={theme.current === 'dark' ? 'sun' : 'moon'} size={18} />
		</button>
	</div>
</header>

<style>
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1.1rem;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
		color: inherit;
	}

	.mark {
		display: grid;
		place-items: center;
		width: 2.1rem;
		height: 2.1rem;
		border-radius: var(--radius-sm);
		background: var(--accent);
		color: var(--accent-text);
	}

	.names {
		display: flex;
		flex-direction: column;
		line-height: 1.15;
	}

	.names strong {
		font-size: 1rem;
		font-weight: 650;
		letter-spacing: -0.01em;
	}

	.names small {
		font-size: 0.72rem;
		color: var(--text-dim);
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}

	.actions button {
		display: grid;
		place-items: center;
		min-width: 2.2rem;
		height: 2.2rem;
		padding-inline: 0.5rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		color: var(--text-dim);
		font-size: 0.78rem;
		font-weight: 600;
		transition:
			color var(--speed) var(--ease),
			border-color var(--speed) var(--ease);
	}

	.actions button:hover {
		color: var(--text);
		border-color: var(--border-strong);
	}
</style>
