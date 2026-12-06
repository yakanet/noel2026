<script lang="ts">
	type Props = {
		title: string;
		lines: string[];
		complaint: string;
	};

	let { title, lines, complaint }: Props = $props();
</script>

<aside class="label">
	<h3>{title}</h3>
	{#each lines as line (line)}
		<p>{line}</p>
	{/each}
	<!-- Wash at 30, do not bleach, tumble dry: the classic care symbols. -->
	<div class="symbols" aria-hidden="true">
		<svg width="26" height="22" viewBox="0 0 26 22">
			<path d="M2 4h22l-3 16H5z" />
			<path d="M6 9c2 2 4-2 7 0s5-2 7 0" />
		</svg>
		<svg width="22" height="22" viewBox="0 0 22 22">
			<path d="M11 2l9 18H2z" />
			<path d="M6 8l10 10M16 8L6 18" />
		</svg>
		<svg width="22" height="22" viewBox="0 0 22 22">
			<rect x="2" y="2" width="18" height="18" />
			<circle cx="11" cy="11" r="6" />
		</svg>
	</div>
	<p class="complaint">{complaint}</p>
</aside>

<style>
	.label {
		max-width: 300px;
		background: #fff;
		color: var(--ink);
		padding: 20px 22px 24px;
		font-size: 14px;
		line-height: 1.45;
		box-shadow: 0 4px 0 var(--red-dark);
		transform: rotate(-3deg);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	h3 {
		font-size: 13px;
		font-weight: 400;
		border-bottom: 1px solid var(--ink);
		padding-bottom: 8px;
	}

	.symbols {
		display: flex;
		gap: 10px;
	}

	.symbols svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
	}

	.complaint {
		font-style: italic;
	}
</style>
