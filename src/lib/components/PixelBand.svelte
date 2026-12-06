<script lang="ts">
	type Motif = 'trees' | 'snowflakes';

	let { motif }: { motif: Motif } = $props();

	const tiles: Record<Motif, { width: number; height: number }> = {
		trees: { width: 56, height: 48 },
		snowflakes: { width: 48, height: 40 }
	};
	const id = $props.id();

	let tile = $derived(tiles[motif]);
</script>

<!-- Each motif is one pattern tile drawn in 4px "stitches", repeated across the band. -->
<div class="band {motif}" aria-hidden="true">
	<svg width="100%" height={tile.height}>
		<defs>
			<pattern {id} width={tile.width} height={tile.height} patternUnits="userSpaceOnUse">
				{#if motif === 'trees'}
					<g fill="var(--cream)">
						<rect x="26" y="4" width="4" height="4" />
						<rect x="22" y="8" width="12" height="4" />
						<rect x="18" y="12" width="20" height="4" />
						<rect x="22" y="16" width="12" height="4" />
						<rect x="14" y="20" width="28" height="4" />
						<rect x="10" y="24" width="36" height="4" />
						<rect x="18" y="28" width="20" height="4" />
						<rect x="10" y="32" width="36" height="4" />
						<rect x="6" y="36" width="44" height="4" />
						<rect x="26" y="40" width="4" height="6" />
						<rect x="2" y="10" width="4" height="4" />
						<rect x="50" y="26" width="4" height="4" />
					</g>
				{:else}
					<g fill="var(--red)">
						<rect x="22" y="8" width="4" height="24" />
						<rect x="12" y="18" width="24" height="4" />
						<rect x="16" y="12" width="4" height="4" />
						<rect x="28" y="12" width="4" height="4" />
						<rect x="16" y="24" width="4" height="4" />
						<rect x="28" y="24" width="4" height="4" />
					</g>
				{/if}
			</pattern>
		</defs>
		<rect width="100%" height="100%" fill="url(#{id})" />
	</svg>
</div>

<style>
	.band {
		padding: 10px 0;
		line-height: 0;
	}

	.trees {
		background: var(--green);
	}

	.snowflakes {
		background: var(--cream);
	}
</style>
