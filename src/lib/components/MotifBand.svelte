<script lang="ts">
	import { motifs, STITCH_COLORS, type MotifName, type Recolor, type Stitch } from '#lib/motifs.ts';
	import { cssColor, type PaletteColor } from '#lib/palette.ts';

	type Props = {
		/** Motifs of one pattern tile, repeated along the whole band. */
		sequence: MotifName[];
		background: PaletteColor;
		recolor?: Recolor;
	};

	let { sequence, background, recolor = {} }: Props = $props();

	const STITCH_PX = 3;
	const GAP_STITCHES = 9;
	const id = $props.id();

	// Motifs sit side by side on a common baseline, each followed by a gap.
	let tile = $derived.by(() => {
		const height = Math.max(...sequence.map((name) => motifs[name].height));
		let width = 0;
		const items = sequence.map((name) => {
			const motif = motifs[name];
			const item = { x: width, y: height - motif.height, layers: motif.layers };
			width += motif.width + GAP_STITCHES;
			return item;
		});
		return { width, height, items };
	});

	function fill(stitch: Stitch): string {
		return cssColor(recolor[stitch] ?? STITCH_COLORS[stitch]);
	}
</script>

<div class="band" style:background={cssColor(background)} aria-hidden="true">
	<svg width="100%" height={tile.height * STITCH_PX} shape-rendering="crispEdges">
		<defs>
			<pattern
				{id}
				width={tile.width}
				height={tile.height}
				patternUnits="userSpaceOnUse"
				patternTransform="scale({STITCH_PX})"
			>
				{#each tile.items as item (item.x)}
					<g transform="translate({item.x} {item.y})">
						{#each item.layers as layer (layer.stitch)}
							<path d={layer.d} fill={fill(layer.stitch)} />
						{/each}
					</g>
				{/each}
			</pattern>
		</defs>
		<rect width="100%" height="100%" fill="url(#{id})" />
	</svg>
</div>

<style>
	.band {
		padding: 12px 0;
		line-height: 0;
	}
</style>
