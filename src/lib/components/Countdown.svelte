<script lang="ts">
	import { onMount } from 'svelte';
	import { COUNTDOWN_REFRESH_MS, countdownFace, type CountdownLabels } from '#lib/countdown.ts';
	import Patch from './Patch.svelte';

	let { target, labels }: { target: Date; labels: CountdownLabels } = $props();

	// The prerendered page holds the count of its build day; hydration recomputes it in the browser.
	let now = $state(new Date());

	onMount(() => {
		const timer = setInterval(() => (now = new Date()), COUNTDOWN_REFRESH_MS);
		return () => clearInterval(timer);
	});

	let face = $derived(countdownFace(target, now, labels));
</script>

<div class="countdown">
	<Patch
		fabric="green"
		tilt={4}
		--patch-padding="22px 30px"
		--patch-gap="4px"
		--patch-align="center"
	>
		<span class="small">{face.before}</span>
		<span class="big">{face.main}</span>
		{#if face.after}
			<span class="small">{face.after}</span>
		{/if}
	</Patch>
</div>

<style>
	.countdown {
		font-family: var(--font-knit);
		text-align: center;
		min-width: 200px;
	}

	.small {
		font-size: 15px;
	}

	.big {
		font-weight: 700;
		font-size: 84px;
		line-height: 1;
	}
</style>
