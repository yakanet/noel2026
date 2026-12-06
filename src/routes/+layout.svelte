<script lang="ts">
	// Latin subsets only: they cover French, the other subsets would be dead weight.
	import '@fontsource/berkshire-swash/latin-400.css';
	import '@fontsource/rubik/latin-400.css';
	import '@fontsource/rubik/latin-400-italic.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Motif from '#lib/components/Motif.svelte';
	import MotifBand from '#lib/components/MotifBand.svelte';
	import { content } from '#lib/content.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- Green stitches turn red on the green band, so the motifs stay visible. -->
<MotifBand
	sequence={['tree', 'snowman', 'gift', 'star', 'bauble']}
	background="green"
	recolor={{ G: 'red' }}
/>
<div class="checker"></div>

{@render children()}

<footer>
	<Motif name="snowman" />
	<p>{content.footer}</p>
	<Motif name="tree" />
</footer>
<div class="checker"></div>
<MotifBand sequence={['snowflake', 'tree']} background="cream" />

<style>
	.checker {
		height: 16px;
		background: repeating-conic-gradient(var(--cream) 0 25%, var(--green) 0 50%) 0 0 / 16px 16px;
	}

	footer {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		gap: 20px;
		text-align: center;
		font-family: var(--font-display);
		font-size: 14px;
		padding: 0 28px 32px;
	}
</style>
