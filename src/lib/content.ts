// Every text and fact shown on the site lives here, so content changes never touch the layout.

import type { CountdownLabels } from '#lib/countdown.ts';

export type Couple = {
	names: string;
	/** Imported image url; the patch shows a placeholder while it is missing. */
	photo?: string;
};

export type ProgrammeSlot = {
	when: string;
	what: string;
};

export type Gift = {
	from: string;
	to: string;
};

const carole = 'Carole & Frank';
const coline = 'Coline & Guillaume';
const melissa = 'Melissa & Thomas';
const bunny = 'Bunny & Mathieu';

const coupleList: Couple[] = [
	{ names: carole },
	{ names: coline },
	{ names: melissa },
	{ names: bunny }
];

export const content = {
	title: 'Noël chez les Broutin',
	kicker: 'Tricoté main pour toute la famille',
	/** Christmas day, local time: the countdown targets its midnight. */
	date: new Date(2026, 11, 25),
	dateLabel: '25 décembre 2026, Pézenas',
	countdown: {
		remaining: { before: 'Plus que', after: 'jours' },
		tomorrow: { before: "C'est", main: 'demain' },
		today: { before: "C'est", main: 'Noël' },
		over: { before: 'Rendez-vous en' }
	} satisfies CountdownLabels,
	intro:
		'Cette année, Noël se tricote à Pézenas. Une maille pour chaque membre de la famille, un fil rouge pour les cadeaux, et un pull bien moche pour tenir chaud à tout le monde. Sortez les aiguilles, on vous explique tout.',

	programme: {
		title: 'Au programme',
		lead: 'Le patron de la journée, maille après maille.',
		slots: [
			{ when: '[HEURE]', what: '[Ce qui se passe]' },
			{ when: '[HEURE]', what: '[Ce qui se passe]' },
			{ when: '[HEURE]', what: '[Ce qui se passe]' }
		] satisfies ProgrammeSlot[]
	},

	rules: {
		title: 'Les règles',
		lead: 'Deux points à retenir, pas un de plus.',
		children: {
			label: 'Pour les enfants',
			headline: 'Pas de règle.',
			text: "Maille à l'endroit, maille à l'envers : tout est permis."
		},
		adults: {
			label: 'Pour les adultes',
			headline: "Les couples à l'honneur.",
			text: 'Cette année, on tricote à deux : chaque couple offre un cadeau à un autre couple, désigné par tirage au sort.'
		}
	},

	couples: {
		title: 'Les couples',
		lead: "Assortis comme les deux manches d'un même pull.",
		list: coupleList,
		photoPlaceholder: 'Photo à venir'
	},

	draw: {
		title: 'Le tirage',
		lead: 'Les fils sont tirés : chaque couple sait pour qui il tricote.',
		giftVerb: 'offre à',
		gifts: [
			{ from: carole, to: coline },
			{ from: coline, to: bunny },
			{ from: bunny, to: melissa },
			{ from: melissa, to: carole }
		] satisfies Gift[],
		careLabel: {
			title: "Étiquette d'entretien",
			lines: ['100 % laine familiale', 'Tirage validé par Maître Grinch'],
			complaint: 'Toute réclamation sera traitée à partir du 26 décembre, ou jamais.'
		}
	},

	footer: "Tricoté à la main, avec beaucoup d'amour et quelques mailles filées."
};
