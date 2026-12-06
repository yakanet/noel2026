// Couple photos, built by scripts/couple-photos.sh from the originals,
// each with the spot of a woolly hat on every head.

import bunny1 from '#lib/assets/couples/bunny-1.avif';
import bunny2 from '#lib/assets/couples/bunny-2.avif';
import bunny3 from '#lib/assets/couples/bunny-3.avif';
import carole1 from '#lib/assets/couples/carole-1.avif';
import carole2 from '#lib/assets/couples/carole-2.avif';
import coline1 from '#lib/assets/couples/coline-1.avif';
import coline2 from '#lib/assets/couples/coline-2.avif';
import melissa1 from '#lib/assets/couples/melissa-1.avif';
import melissa2 from '#lib/assets/couples/melissa-2.avif';

/**
 * Where a hat sits, in percent of the photo: x is the middle of the head,
 * y the line where the brim meets the forehead, tilt in degrees.
 */
export type HatSpot = { x: number; y: number; width: number; tilt: number };

export type CouplePhoto = {
	src: string;
	/** One per head, the same person first in every photo of a couple, so each keeps their hat colour. */
	hats: HatSpot[];
};

export const couplePhotos = {
	carole: [
		{
			src: carole1,
			hats: [
				{ x: 21, y: 24, width: 40, tilt: -6 },
				{ x: 80, y: 40, width: 38, tilt: 10 }
			]
		},
		{
			src: carole2,
			hats: [
				{ x: 15, y: 20, width: 32, tilt: -4 },
				{ x: 41, y: 34, width: 32, tilt: 6 }
			]
		}
	],
	coline: [
		{
			src: coline2,
			hats: [
				{ x: 24, y: 23, width: 30, tilt: 4 },
				{ x: 64, y: 23, width: 30, tilt: -6 }
			]
		},
		{
			src: coline1,
			hats: [
				{ x: 66, y: 22, width: 40, tilt: 10 },
				{ x: 17, y: 27, width: 32, tilt: -6 }
			]
		}
	],
	melissa: [
		{
			src: melissa2,
			hats: [
				{ x: 44, y: 27, width: 26, tilt: -6 },
				{ x: 62, y: 29, width: 22, tilt: 4 }
			]
		},
		{
			src: melissa1,
			hats: [
				{ x: 66, y: 25, width: 22, tilt: 6 },
				{ x: 30, y: 33, width: 26, tilt: -8 }
			]
		}
	],
	bunny: [
		{
			src: bunny1,
			hats: [
				{ x: 33, y: 18, width: 22, tilt: -4 },
				{ x: 78, y: 31, width: 28, tilt: 8 }
			]
		},
		{
			src: bunny3,
			hats: [
				{ x: 34, y: 26, width: 30, tilt: -4 },
				{ x: 70, y: 42, width: 26, tilt: 5 }
			]
		},
		{
			src: bunny2,
			hats: [
				{ x: 64, y: 21, width: 30, tilt: 6 },
				{ x: 35, y: 21, width: 30, tilt: -8 }
			]
		}
	]
} satisfies Record<string, CouplePhoto[]>;
