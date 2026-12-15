import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

function resolveBuildSiteUrl(): string {
  const raw =
    process.env.SITE_URL?.trim() ||
    process.env.CANONICAL_DOMAIN?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : '') ||
    (process.env.APP_URL &&
    process.env.APP_URL !== 'MY_APP_URL' &&
    /^https?:\/\//i.test(process.env.APP_URL.trim())
      ? process.env.APP_URL.trim()
      : '');
  if (!raw) return '';
  try {
    const parsed = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (
      parsed.hostname !== 'localhost' &&
      parsed.hostname !== '127.0.0.1' &&
      parsed.protocol === 'http:'
    ) {
      parsed.protocol = 'https:';
    }
    return parsed.origin;
  } catch {
    return '';
  }
}

export default defineConfig(() => {
  const buildSiteUrl = resolveBuildSiteUrl();

  return {
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(buildSiteUrl),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Injects canonical + WebSite JSON-LD into dist/index.html during Vite build when site URL is known
      {
        name: 'inject-build-home-seo',
        apply: 'build',
        transformIndexHtml(html) {
          if (!buildSiteUrl) return html;
          const heroImg = `${buildSiteUrl}/src/assets/images/hero_crochet_boutique_1795971580208.jpg`;
          const websiteJsonLd = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'FIZAH.KNITS',
            alternateName: 'Fizah Knits',
            url: `${buildSiteUrl}/`,
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: `${buildSiteUrl}/shop?q={search_term_string}`,
              },
              'query-input': 'required name=search_term_string',
            },
          });
          const canonicalBlock = `<link rel="canonical" href="${buildSiteUrl}/" />
    <meta property="og:url" content="${buildSiteUrl}/" />
    <script type="application/ld+json" data-fizah-seo="jsonld">${websiteJsonLd}</script>`;
          return html
            .replace('/src/assets/images/hero_crochet_boutique_1795971580208.jpg', heroImg)
            .replace('/src/assets/images/hero_crochet_boutique_1795971580208.jpg', heroImg)
            .replace('<!-- SEO_META_END -->', `${canonicalBlock}\n    <!-- SEO_META_END -->`);
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/motion')) {
              return 'motion-vendor';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons-vendor';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
