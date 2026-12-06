<script lang="ts">
	// Latin subsets only: they cover French, the other subsets would be dead weight.
	import '@fontsource/silkscreen/latin-400.css';
	import '@fontsource/silkscreen/latin-700.css';
	import '@fontsource/rubik/latin-400.css';
	import '@fontsource/rubik/latin-400-italic.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import PixelBand from '#lib/components/PixelBand.svelte';
	import { content } from '#lib/content.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<PixelBand motif="trees" />
<div class="checker"></div>

{@render children()}

<footer>
	<p>{content.footer}</p>
</footer>
<div class="checker"></div>
<PixelBand motif="snowflakes" />

<style>
	.checker {
		height: 16px;
		background: repeating-conic-gradient(var(--cream) 0 25%, var(--green) 0 50%) 0 0 / 16px 16px;
	}

	footer {
		text-align: center;
		font-family: var(--font-knit);
		font-size: 14px;
		padding: 0 28px 32px;
	}
</style>
