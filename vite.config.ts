/// <reference types="node" />
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Path the site is served under: the deploy workflow takes it from the GitHub Pages configuration
// (empty on a custom domain, /<repository> on <owner>.github.io).
const base = (process.env.BASE_PATH ?? '') as '' | `/${string}`;

// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
function runesOutsideDependencies({ filename }: { filename: string }): true | undefined {
	if (filename.split(/[/\\]/).includes('node_modules')) {
		return undefined;
	}
	return true;
}

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: { runes: runesOutsideDependencies },
			adapter: adapter(),
			paths: { base }
		})
	]
});
