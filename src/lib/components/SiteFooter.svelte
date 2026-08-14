<script lang="ts">
	import Icon from './Icon.svelte';
	import { locale } from '$lib/state/locale.svelte';

	const t = $derived(locale.t);
	let copied = $state(false);

	async function share() {
		const url = window.location.href;
		const data = { title: 'RadioHub', text: t.tagline, url };

		// navigator.share is unavailable on desktop Firefox/Chrome and throws on cancel,
		// so the clipboard path is the fallback rather than an afterthought.
		if (navigator.share && navigator.canShare?.(data)) {
			try {
				await navigator.share(data);
				return;
			} catch {
				return; // user dismissed the sheet — not an error worth surfacing
			}
		}

		try {
			await navigator.clipboard.writeText(url);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			/* clipboard blocked — nothing useful left to try */
		}
	}
</script>

<footer class="shell">
	<div class="about">
		<h2>{t.aboutTitle}</h2>
		<p>{t.aboutBody}</p>
	</div>

	<div class="side">
		<button onclick={share}>
			<Icon name="share" size={16} />
			<span>{copied ? t.shareCopied : t.share}</span>
		</button>
		<p class="note">{t.footerNote}</p>
	</div>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1.5rem;
		padding-block: 2.5rem 3rem;
		border-top: 1px solid var(--border);
	}

	.about {
		max-width: 46ch;
	}

	.about h2 {
		margin-bottom: 0.4rem;
		font-size: 1rem;
	}

	.about p {
		font-size: 0.87rem;
		color: var(--text-dim);
	}

	.side {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.8rem;
	}

	.side button {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.5rem 1rem;
		font-size: 0.83rem;
		font-weight: 500;
		border: 1px solid var(--border);
		border-radius: 999px;
		color: var(--text-dim);
	}

	.side button:hover {
		color: var(--text);
		border-color: var(--border-strong);
	}

	.note {
		font-size: 0.78rem;
		color: var(--text-dim);
	}
</style>
