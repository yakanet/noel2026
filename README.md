# Noël chez les Broutin

Static family Christmas website: programme, gift rules and the result of the couple gift draw.

Built with SvelteKit and `@sveltejs/adapter-static`, deployed to GitHub Pages.

## Content

Every text and fact shown on the site lives in `src/lib/content.ts`. Couple photos are imported
images: add the file under `src/lib/assets/`, import it in `content.ts` and set the couple's `photo`.

## Development

```sh
npm install
npm run dev
```

Checks: `npm run check` (types) and `npm run lint` (formatting).

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with the base
path GitHub Pages reports (empty on a custom domain) and publishes `build/`. In the repository
settings, Pages must use "GitHub Actions" as its source.
