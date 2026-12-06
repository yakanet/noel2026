<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { MotifName } from '#lib/motifs.ts';
	import Motif from './Motif.svelte';

	type Props = { title: string; lead: string; motif: MotifName; children: Snippet };

	let { title, lead, motif, children }: Props = $props();
</script>

<section>
	<div class="head">
		<div class="title">
			<Motif name={motif} />
			<h2>{title}</h2>
		</div>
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

	.title {
		display: flex;
		align-items: center;
		gap: 14px;
	}

	h2 {
		font-size: clamp(28px, 4vw, 38px);
	}

	p {
		font-style: italic;
	}
</style>
