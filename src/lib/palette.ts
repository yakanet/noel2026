/** Colour names of the site, matching the CSS variables declared in app.css. */
export type PaletteColor =
	'red' | 'red-dark' | 'green' | 'cream' | 'ink' | 'orange' | 'gold' | 'brown';

export function cssColor(color: PaletteColor): string {
	return `var(--${color})`;
}
