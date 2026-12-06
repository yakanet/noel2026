<script lang="ts">
	import { motifs, stitchColor, type MotifName, type Recolor } from '#lib/motifs.ts';

	type Props = {
		name: MotifName;
		/** Size of one stitch, in pixels. */
		stitch?: number;
		/** Accessible name; without it the motif is decorative. */
		label?: string;
		recolor?: Recolor;
	};

	let { name, stitch = 3, label, recolor }: Props = $props();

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
		<path d={layer.d} fill={stitchColor(layer.stitch, recolor)} />
	{/each}
</svg>

<style>
	svg {
		display: block;
		flex: none;
	}
</style>
