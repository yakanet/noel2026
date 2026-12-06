<script module lang="ts">
	/** Thread colors share their names with the palette variables of app.css. */
	export type Color = 'cream' | 'green' | 'red';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		fabric: Color;
		/** Defaults to the thread that stands out best on the fabric. */
		thread?: Color;
		/** Rotation in degrees, so the patches look sewn on by hand. */
		tilt?: number;
		children: Snippet;
	};

	const defaultThreads: Record<Color, Color> = { cream: 'red', green: 'cream', red: 'cream' };

	let { fabric, thread, tilt = 0, children }: Props = $props();

	let stitch = $derived(thread ?? defaultThreads[fabric]);
</script>

<!-- Callers tune the inside with --patch-padding, --patch-gap and --patch-align. -->
<div class="patch fabric-{fabric}" style:transform="rotate({tilt}deg)">
	<div class="stitches" style:border-color="var(--{stitch})">
		{@render children()}
	</div>
</div>

<style>
	.patch {
		padding: 10px;
		height: 100%;
	}

	.stitches {
		height: 100%;
		border: 3px dashed;
		padding: var(--patch-padding, 22px 24px);
		display: flex;
		flex-direction: column;
		gap: var(--patch-gap, 8px);
		align-items: var(--patch-align, stretch);
	}

	.fabric-cream {
		background: var(--cream);
		color: var(--ink);
	}

	.fabric-green {
		background: var(--green);
		color: var(--cream);
	}

	.fabric-red {
		background: var(--red-dark);
		color: var(--cream);
	}
</style>
