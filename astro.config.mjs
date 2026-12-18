import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';
import remarkEmptySections from './src/lib/remark-empty-sections.mjs';
import { rehypeResourceLinks } from './src/lib/resource-links.mjs';

export default defineConfig({
  site: 'https://youngjae0213.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (url) => !new URL(url).pathname.startsWith('/404') })],
  markdown: { processor: unified({ remarkPlugins: [remarkMath, remarkEmptySections], rehypePlugins: [rehypeKatex, rehypeResourceLinks] }) },
});
