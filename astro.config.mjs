// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://portafolio-brayanmejia.vercel.app',
	adapter: vercel(),
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		sitemap({
			// El 404 no debe aparecer en el sitemap.
			filter: (page) => !page.replace(/\/$/, '').endsWith('/404'),
		}),
	],
});
