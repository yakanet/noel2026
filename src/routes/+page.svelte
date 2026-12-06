<script lang="ts">
	import { content } from '#lib/content.ts';
	import CareLabel from '#lib/components/CareLabel.svelte';
	import Countdown from '#lib/components/Countdown.svelte';
	import Motif from '#lib/components/Motif.svelte';
	import Patch from '#lib/components/Patch.svelte';
	import Section from '#lib/components/Section.svelte';

	const { programme, rules, couples, draw } = content;

	// Alternating fabrics and slight rotations make the patches look hand-sewn.
	const coupleFabrics = ['green', 'red'] as const;
	const coupleTilts = [-2, 1.5, -1, 2];
</script>

<svelte:head>
	<title>{content.title}</title>
	<meta name="description" content={content.intro} />
</svelte:head>

{#snippet rule(r: { label: string; headline: string; text: string })}
	<span class="patch-label">{r.label}</span>
	<h3 class="patch-headline">{r.headline}</h3>
	<p>{r.text}</p>
{/snippet}

<main>
	<header class="hero">
		<div class="hero-text">
			<p class="kicker">{content.kicker}</p>
			<h1>{content.title}</h1>
			<p class="dateline">{content.dateLabel}</p>
			<p class="intro">{content.intro}</p>
		</div>
		<div class="hero-side">
			<Motif name="snowman" stitch={10} />
			<Countdown target={content.date} labels={content.countdown} />
		</div>
	</header>

	<Section title={programme.title} lead={programme.lead} motif="star">
		<div class="row">
			{#each programme.slots as slot}
				<div class="cell">
					<Patch fabric="green">
						<span class="slot-when">{slot.when}</span>
						<span>{slot.what}</span>
					</Patch>
				</div>
			{/each}
		</div>
	</Section>

	<Section title={rules.title} lead={rules.lead} motif="tree">
		<div class="row">
			<div class="cell">
				<Patch fabric="cream" tilt={-1.5}>{@render rule(rules.children)}</Patch>
			</div>
			<div class="cell wide">
				<Patch fabric="cream" thread="green" tilt={1}>{@render rule(rules.adults)}</Patch>
			</div>
		</div>
	</Section>

	<Section title={couples.title} lead={couples.lead} motif="bauble">
		<div class="row">
			{#each couples.list as couple, index (couple.names)}
				<div class="cell narrow">
					<Patch
						fabric={coupleFabrics[index % 2]}
						tilt={coupleTilts[index]}
						--patch-padding="14px"
						--patch-gap="12px"
					>
						{#if couple.photo}
							<img class="photo" src={couple.photo} alt={couple.names} />
						{:else}
							<div class="photo placeholder">{couples.photoPlaceholder}</div>
						{/if}
						<span class="couple-names">{couple.names}</span>
					</Patch>
				</div>
			{/each}
		</div>
	</Section>

	<Section title={draw.title} lead={draw.lead} motif="gift">
		<div class="row draw">
			<div class="cell wide">
				<Patch fabric="cream">
					<ul class="gifts">
						{#each draw.gifts as gift (gift.from)}
							<li>
								<span class="giver">{gift.from}</span>
								<span class="verb">
									<Motif name="gift" stitch={2} />
									{draw.giftVerb}
								</span>
								<span class="receiver">{gift.to}</span>
							</li>
						{/each}
					</ul>
				</Patch>
			</div>
			<CareLabel {...draw.careLabel} />
		</div>
	</Section>
</main>

<style>
	main {
		max-width: 1100px;
		margin: 0 auto;
		padding: 64px 28px 72px;
		display: flex;
		flex-direction: column;
		gap: 72px;
	}

	.hero {
		display: flex;
		flex-wrap: wrap;
		gap: 40px;
		align-items: center;
		justify-content: space-between;
	}

	.hero-side {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: flex-end;
		gap: 24px;
		margin-inline: auto;
	}

	.hero-text {
		flex: 2 1 520px;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.kicker,
	.dateline,
	.slot-when,
	.patch-label,
	.couple-names,
	.giver,
	.receiver {
		font-family: var(--font-display);
	}

	.kicker {
		font-size: 16px;
		letter-spacing: 0.1em;
	}

	h1 {
		font-size: clamp(48px, 8vw, 104px);
		line-height: 0.95;
		text-shadow: 5px 5px 0 var(--red-dark);
	}

	.dateline {
		font-size: 22px;
	}

	.intro {
		font-size: 20px;
		max-width: 580px;
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		gap: 24px;
	}

	.cell {
		flex: 1 1 240px;
	}

	/* Narrow cells keep two couples per row on a phone. */
	.cell.narrow {
		flex-basis: 140px;
	}

	.cell.wide {
		flex: 1.4 1 380px;
	}

	.slot-when {
		font-size: 20px;
	}

	.patch-label {
		font-size: 15px;
		color: var(--green);
	}

	.patch-headline {
		font-size: clamp(28px, 3.4vw, 38px);
		color: var(--red);
	}

	.photo {
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		display: block;
	}

	.placeholder {
		background: color-mix(in srgb, var(--cream) 15%, transparent);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 14px;
	}

	.couple-names {
		font-size: 18px;
		line-height: 1.2;
		text-align: center;
	}

	.draw {
		align-items: flex-start;
		gap: 32px;
	}

	.gifts {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	/* Equal side columns keep the verb at the same place on every row. */
	.gifts li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		align-items: center;
		gap: 12px;
		padding: 14px 0;
		border-bottom: 2px dotted var(--red);
	}

	.gifts li:last-child {
		border-bottom: 0;
	}

	.giver,
	.receiver {
		font-size: 20px;
	}

	.giver {
		color: var(--green);
	}

	.receiver {
		color: var(--red);
		text-align: right;
	}

	.verb {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		font-style: italic;
	}

	/* On a phone the three columns are too narrow: giver, verb and receiver stack instead. */
	@media (max-width: 560px) {
		.gifts li {
			grid-template-columns: 1fr;
			gap: 4px;
		}

		.verb {
			justify-content: flex-start;
		}

		.receiver {
			text-align: left;
		}
	}
</style>
