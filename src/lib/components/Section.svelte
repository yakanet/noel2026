<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, lead, children }: { title: string; lead: string; children: Snippet } = $props();
</script>

<section>
	<div class="head">
		<h2>{title}</h2>
		<p>{lead}</p>
	</div>
	{@render children()}
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		gap: 28px;
	}

	.head {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	h2 {
		font-size: clamp(28px, 4vw, 38px);
	}

	p {
		font-style: italic;
	}
</style>
