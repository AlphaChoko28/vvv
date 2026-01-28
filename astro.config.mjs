import { defineConfig } from 'astro/config';

// Astro configuration file
// Define basic site metadata and enable markdown support with syntax highlighting.
export default defineConfig({
  site: 'https://techscopelab.com',
  markdown: {
    syntaxHighlight: 'prism',
  },
});