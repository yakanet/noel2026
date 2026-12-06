<script lang="ts">
	import Motif from '#lib/components/Motif.svelte';
	import type { Recolor } from '#lib/motifs.ts';
	import type { CouplePhoto } from '#lib/photos.ts';

	type Props = {
		photos: CouplePhoto[];
		alt: string;
	};

	let { photos, alt }: Props = $props();

	// The two heads of a couple get hats of different colours, in the order of photo.hats.
	const hatColors: Recolor[] = [{}, { R: 'green' }];

	let index = $state(0);
	let hatsOn = $state(false);

	let photo = $derived(photos[index]);

	// A mouse puts the hats on by hovering; a finger or a key does it with the first press.
	function onpointerenter(event: PointerEvent) {
		if (event.pointerType === 'mouse') {
			hatsOn = true;
		}
	}

	function onpointerleave(event: PointerEvent) {
		if (event.pointerType === 'mouse') {
			hatsOn = false;
		}
	}

	// Once the hats are on, each press pulls the thread to the next photo.
	function onclick() {
		if (hatsOn) {
			index = (index + 1) % photos.length;
		} else {
			hatsOn = true;
		}
	}
</script>

<button
	type="button"
	class="portrait"
	class:hats-on={hatsOn}
	{onpointerenter}
	{onpointerleave}
	{onclick}
>
	<img src={photo.src} {alt} loading="lazy" decoding="async" />
	<!-- Keyed by photo, so the next photo's hats do not swing over from the previous angles. -->
	{#each photo.hats as hat, i (`${photo.src}-${i}`)}
		<span
			class="hat"
			style:left="{hat.x}%"
			style:top="{hat.y}%"
			style:width="{hat.width}%"
			style:--tilt="{hat.tilt}deg"
		>
			<Motif name="beanie" recolor={hatColors[i]} />
		</span>
	{/each}
</button>

<style>
	.portrait {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 1;
		padding: 0;
		border: 0;
		overflow: hidden;
		cursor: pointer;
		background: none;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	/*
	 * The brim, the last rows of the beanie motif, overlaps the forehead line of the hat spot.
	 * The hat waits above it, then drops onto the head.
	 */
	.hat {
		position: absolute;
		transform: translate(-50%, -85%) rotate(var(--tilt));
		translate: 0 -60%;
		opacity: 0;
		transition:
			translate 0.4s cubic-bezier(0.3, 1.5, 0.5, 1),
			opacity 0.2s;
	}

	.hats-on .hat {
		translate: none;
		opacity: 1;
	}

	.hat :global(svg) {
		width: 100%;
		height: auto;
	}

	@media (prefers-reduced-motion: reduce) {
		.hat {
			transition: none;
		}
	}
</style>
