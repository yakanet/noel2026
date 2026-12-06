// Every text and fact shown on the site lives here, so content changes never touch the layout.

import type { CountdownLabels } from '#lib/countdown.ts';
import type { MotifName } from '#lib/motifs.ts';
import type { PaletteColor } from '#lib/palette.ts';
import { couplePhotos, type CouplePhoto } from '#lib/photos.ts';

export type Couple = {
	names: string;
	/** The first one shows; a click pulls the thread to the next. */
	photos: CouplePhoto[];
	/** Wool of the hats, one per head; a red and a green hat by default. */
	hatColors?: PaletteColor[];
};

/** A patch with a small label, a headline and a sentence. */
export type PatchText = {
	label: string;
	headline: string;
	text: string;
};

export type ProgrammeSlot = PatchText & { motif: MotifName };

export type Gift = {
	from: string;
	to: string;
};

const carole = 'Carole & Frank';
const coline = 'Coline & Guillaume';
const melissa = 'Melissa & Thomas';
const bunny = 'Bunny & Mathieu';

const coupleList: Couple[] = [
	{ names: carole, photos: couplePhotos.carole },
	{ names: coline, photos: couplePhotos.coline },
	{ names: melissa, photos: couplePhotos.melissa },
	{ names: bunny, photos: couplePhotos.bunny, hatColors: ['red', 'red'] }
];

export const content = {
	title: 'Noël chez les Broutin',
	kicker: 'Tricoté main pour toute la famille',
	/** Christmas day, local time: the countdown targets its midnight. */
	date: new Date(2026, 11, 25),
	dateLabel: '25 décembre 2026, Pézenas',
	dressCode: 'Tenue de soirée de rigueur, le pull de Noël reste au placard.',
	countdown: {
		remaining: { before: 'Plus que', after: 'jours' },
		tomorrow: { before: "C'est", main: 'demain' },
		today: { before: "C'est", main: 'Noël' },
		over: { before: 'Rendez-vous en' }
	} satisfies CountdownLabels,
	intro:
		'Cette année, Noël se tricote à Pézenas. Une maille pour chaque membre de la famille, un fil rouge pour les cadeaux, et tout le monde sur son trente-et-un. Sortez les aiguilles, on vous explique tout.',

	programme: {
		title: 'Au programme',
		lead: 'Le patron de la journée, maille après maille.',
		slots: [
			{
				label: '1er rang',
				headline: "L'apéro",
				text: 'On monte les mailles : bulles, petits fours et retrouvailles.',
				motif: 'glass'
			},
			{
				label: '2e rang',
				headline: 'Le repas de Noël',
				text: "Le corps de l'ouvrage, retrouvailles autour des petits plats inattendus, sans compter les rangs.",
				motif: 'log'
			},
			{
				label: '3e rang',
				headline: "L'ouverture des cadeaux",
				text: 'Le Père Noël passe pour les enfants, puis on rabat les mailles : chacun découvre son cadeau.',
				motif: 'hat'
			}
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
		hint: 'Les nuits sont fraîches à Noël : passez sur une photo pour couvrir les têtes, cliquez pour voir la suite.'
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
