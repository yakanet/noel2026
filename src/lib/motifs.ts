// Knitted motifs, drawn stitch by stitch like the pattern of a Christmas sweater.
// Each letter is one stitch colour, a dot leaves the stitch empty.

import { cssColor, type PaletteColor } from '#lib/palette.ts';

export type Stitch = 'W' | 'K' | 'O' | 'G' | 'R' | 'Y' | 'B';

export const STITCH_COLORS: Record<Stitch, PaletteColor> = {
	W: 'cream',
	K: 'ink',
	O: 'orange',
	G: 'green',
	R: 'red',
	Y: 'gold',
	B: 'brown'
};

/** Stitch colours replaced on a given background, e.g. green stitches on a green band. */
export type Recolor = Partial<Record<Stitch, PaletteColor>>;

export function stitchColor(stitch: Stitch, recolor: Recolor = {}): string {
	return cssColor(recolor[stitch] ?? STITCH_COLORS[stitch]);
}

const GRIDS = {
	snowman: [
		'......KKKK......',
		'......KKKK......',
		'......KKKK......',
		'....KKKKKKKK....',
		'.....WWWWWW.....',
		'....WWKWWKWW....',
		'....WWWWOOOW....',
		'....WWWWWWWW....',
		'.....WWWWWW.....',
		'...GGGGGGGGGG...',
		'....WWWGGWWW....',
		'...WWWWGGWWWW...',
		'..WWWWWWWWWWWW..',
		'..WWWWWKWWWWWW..',
		'..WWWWWWWWWWWW..',
		'..WWWWWKWWWWWW..',
		'...WWWWWWWWWW...',
		'....WWWWWWWW....'
	],
	tree: [
		'.......Y.......',
		'......YYY......',
		'.......G.......',
		'......GGG......',
		'.....GGWGG.....',
		'....GGGGGGG....',
		'.....GGGGG.....',
		'....GGYGGGG....',
		'...GGGGGGWGG...',
		'..GGGGGGGGGGG..',
		'....GGGGGGG....',
		'...GGWGGGGYGG..',
		'..GGGGGGGGGGG..',
		'.GGGGGYGGGGWGG.',
		'GGGGGGGGGGGGGGG',
		'......BBB......',
		'......BBB......'
	],
	gift: [
		'....WW...WW....',
		'.....WW.WW.....',
		'.......W.......',
		'.GGGGGGWGGGGGG.',
		'.GGGGGGWGGGGGG.',
		'..GGGGGWGGGGG..',
		'..WWWWWWWWWWW..',
		'..GGGGGWGGGGG..',
		'..GGGGGWGGGGG..',
		'..GGGGGWGGGGG..',
		'..GGGGGWGGGGG..',
		'..GGGGGWGGGGG..'
	],
	bauble: [
		'....YYYY....',
		'....Y..Y....',
		'...GGGGGG...',
		'.GGGGGGGGGG.',
		'GGWWGGGGGGGG',
		'GWWGGGGGGGGG',
		'WWWWWWWWWWWW',
		'GGGGGGGGGGGG',
		'GGGGGGGGGGGG',
		'.GGGGGGGGGG.',
		'..GGGGGGGG..',
		'....GGGG....'
	],
	star: [
		'......Y......',
		'.....YYY.....',
		'.....YYY.....',
		'YYYYYYYYYYYYY',
		'.YYYYYYYYYYY.',
		'..YYYYYYYYY..',
		'...YYYYYYY...',
		'..YYYYYYYYY..',
		'..YYYY.YYYY..',
		'.YYY.....YYY.',
		'YY.........YY'
	],
	glass: [
		'...W...W...',
		'......W....',
		'W.........W',
		'WYYYYYYYYYW',
		'WYYWYYYYYYW',
		'.WYYYYYWYW.',
		'.WYYYYYYYW.',
		'..WYYWYYW..',
		'...WYYYW...',
		'....WWW....',
		'.....W.....',
		'.....W.....',
		'.....W.....',
		'...WWWWW...'
	],
	log: [
		'...WWWWWWWWWW...',
		'..WWWWGGWGGWWW..',
		'.WWWWWWGRRGWWWW.',
		'.WWWBWWWWWBWWWOO',
		'.BBBBBBBBBBBBOYO',
		'.BBBBBBBBBBBBOOO',
		'.BBBBBBBBBBBBOYO',
		'..BBBBBBBBBBBOO.'
	],
	hat: [
		'...........WW.',
		'..........WWWW',
		'........RRRWW.',
		'......RRRRR...',
		'.....RRRRRR...',
		'....RRRRRRR...',
		'...RRRRRRRR...',
		'..RRRRRRRRRR..',
		'.WWWWWWWWWWWW.',
		'WWWWWWWWWWWWWW',
		'.WWWWWWWWWWWW.'
	],
	beanie: [
		'......WWWW......',
		'.....WWWWWW.....',
		'......WWWW......',
		'.....RRRRRR.....',
		'...RRRRRRRRRR...',
		'..RRRWRRRRWRRR..',
		'.RRRWWWRRWWWRRR.',
		'.RRRRWRRRRWRRRR.',
		'RRRRRRRRRRRRRRRR',
		'WWWWWWWWWWWWWWWW',
		'WRWRWRWRWRWRWRWR',
		'WWWWWWWWWWWWWWWW'
	],
	snowflake: [
		'.....R.....',
		'.R...R...R.',
		'..R..R..R..',
		'...R.R.R...',
		'....RRR....',
		'RRRRRRRRRRR',
		'....RRR....',
		'...R.R.R...',
		'..R..R..R..',
		'.R...R...R.',
		'.....R.....'
	]
} satisfies Record<string, string[]>;

export type MotifName = keyof typeof GRIDS;

/** One path per stitch colour, in a viewBox of one unit per stitch. */
type KnittedMotif = {
	width: number;
	height: number;
	layers: { stitch: Stitch; d: string }[];
};

function isStitch(char: string): char is Stitch {
	return char in STITCH_COLORS;
}

function knit(rows: string[]): KnittedMotif {
	const paths = new Map<Stitch, string>();
	rows.forEach((row, y) => {
		// Consecutive stitches of one colour become a single rectangle.
		for (const run of row.matchAll(/(.)\1*/g)) {
			const char = run[1];
			if (isStitch(char)) {
				const x = run.index;
				const length = run[0].length;
				paths.set(char, `${paths.get(char) ?? ''}M${x} ${y}h${length}v1h-${length}z`);
			}
		}
	});
	return {
		width: rows[0].length,
		height: rows.length,
		layers: [...paths].map(([stitch, d]) => ({ stitch, d }))
	};
}

export const motifs = Object.fromEntries(
	Object.entries(GRIDS).map(([name, rows]) => [name, knit(rows)])
) as Record<MotifName, KnittedMotif>;
