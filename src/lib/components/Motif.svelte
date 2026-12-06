<script lang="ts">
	import { motifs, STITCH_COLORS, type MotifName } from '#lib/motifs.ts';
	import { cssColor } from '#lib/palette.ts';

	type Props = {
		name: MotifName;
		/** Size of one stitch, in pixels. */
		stitch?: number;
		/** Accessible name; without it the motif is decorative. */
		label?: string;
	};

	let { name, stitch = 3, label }: Props = $props();

	let motif = $derived(motifs[name]);
</script>

<svg
	width={motif.width * stitch}
	height={motif.height * stitch}
	viewBox="0 0 {motif.width} {motif.height}"
	shape-rendering="crispEdges"
	role="img"
	aria-label={label}
	aria-hidden={label === undefined}
>
	{#each motif.layers as layer (layer.stitch)}
		<path d={layer.d} fill={cssColor(STITCH_COLORS[layer.stitch])} />
	{/each}
</svg>

<style>
	svg {
		display: block;
		flex: none;
	}
</style>
