<script lang="ts">
	/**
	 * Inline SVG icon set — replaces the ~120 KB FontAwesome 4 webfont bundle the old
	 * site loaded (five font files plus a stylesheet) for the handful of glyphs used here.
	 */
	type IconName =
		| 'play'
		| 'pause'
		| 'heart'
		| 'heart-filled'
		| 'search'
		| 'close'
		| 'volume'
		| 'volume-muted'
		| 'sun'
		| 'moon'
		| 'share'
		| 'alert'
		| 'retry'
		| 'radio';

	interface Props {
		name: IconName;
		size?: number;
	}

	const { name, size = 20 }: Props = $props();

	const paths: Record<IconName, string> = {
		play: 'M8 5.14v13.72a.5.5 0 0 0 .77.42l10.5-6.86a.5.5 0 0 0 0-.84L8.77 4.72a.5.5 0 0 0-.77.42Z',
		pause: 'M7 4h3v16H7zM14 4h3v16h-3z',
		heart:
			'M12 20.25S3.75 15.5 3.75 9.75A4.5 4.5 0 0 1 12 7.2a4.5 4.5 0 0 1 8.25 2.55c0 5.75-8.25 10.5-8.25 10.5Z',
		'heart-filled':
			'M12 20.25S3.75 15.5 3.75 9.75A4.5 4.5 0 0 1 12 7.2a4.5 4.5 0 0 1 8.25 2.55c0 5.75-8.25 10.5-8.25 10.5Z',
		search: 'M11 4a7 7 0 1 0 4.2 12.6l3.6 3.6 1.4-1.4-3.6-3.6A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
		close: 'M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z',
		volume: 'M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4Z',
		'volume-muted': 'M4 9v6h4l5 4V5L8 9H4Zm11.6 0L14 10.6 15.4 12 14 13.4 15.6 15l1.4-1.4L18.4 15 20 13.4 18.6 12 20 10.6 18.4 9 17 10.4 15.6 9Z',
		sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5h0v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.1 2.1m10 10 2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1',
		moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z',
		share: 'M14 5v3.5C8.5 9 5 13 4 19c2.5-3.5 5.5-4.5 10-4.5V18l7-6.5L14 5Z',
		alert: 'M12 3 1.5 21h21L12 3Zm0 5.5 1 6h-2l1-6ZM11 17h2v2h-2v-2Z',
		retry: 'M12 5V2L7.5 6.5 12 11V8a5 5 0 1 1-5 5H5a7 7 0 1 0 7-8Z',
		radio: 'M17.5 4 6 8h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 1.3-1.9l12.5-4.4.7 1.9ZM8 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8 1h3v2h-3v-2Z'
	};

	const stroked = $derived(name === 'sun' || name === 'heart');
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill={stroked ? 'none' : 'currentColor'}
	stroke={stroked ? 'currentColor' : 'none'}
	stroke-width={stroked ? 1.8 : 0}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	focusable="false"
>
	<path d={paths[name]} />
</svg>
