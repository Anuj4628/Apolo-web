import { resolve } from 'path';
import fs from 'fs';
import { defineConfig } from 'vite';

function copyAssetsPlugin() {
  return {
    name: 'copy-root-assets',
    closeBundle() {
      const srcDir = resolve(__dirname, 'assets');
      const destDir = resolve(__dirname, 'dist', 'assets');
      const excludedRefNames = new Set([
        'dimension pdf',
        'Dimension SS',
        'dimension diagram',
        'dimension_module_audit_and_apollo_blueprint.md',
      ]);
      if (fs.existsSync(srcDir)) {
        try {
          fs.cpSync(srcDir, destDir, {
            recursive: true,
            filter: (sourcePath) => {
              const rel = sourcePath.slice(srcDir.length).replace(/^[\\/]+/, '');
              if (!rel) return true;
              const topSeg = rel.split(/[\\/]/)[0];
              return !excludedRefNames.has(topSeg);
            },
          });
          console.log('✓ Successfully copied all production assets to dist/assets');
        } catch (err) {
          console.error('Failed to copy assets:', err);
        }
      }
      const logoSrc = resolve(__dirname, 'logo');
      const logoDest = resolve(__dirname, 'dist', 'logo');
      if (fs.existsSync(logoSrc)) {
        try {
          fs.cpSync(logoSrc, logoDest, { recursive: true });
          console.log('✓ Successfully copied logo to dist/logo');
        } catch (err) {
          console.error('Failed to copy logo:', err);
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [
    copyAssetsPlugin(),
    {
      name: 'products-rewrite',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url || '';
          const cleanPath = rawUrl.split('?')[0].replace(/\/+$/, '') || '/';
          const queryIndex = rawUrl.indexOf('?');
          const qs = queryIndex !== -1 ? rawUrl.slice(queryIndex) : '';

          if (
            cleanPath === '/products' ||
            cleanPath === '/product' ||
            (cleanPath.startsWith('/products/') && !/\.\w+$/.test(cleanPath)) ||
            (cleanPath.startsWith('/product/') && !/\.\w+$/.test(cleanPath)) ||
            cleanPath === '/materials' ||
            cleanPath === '/material' ||
            (cleanPath.startsWith('/materials/') && !/\.\w+$/.test(cleanPath)) ||
            (cleanPath.startsWith('/material/') && !/\.\w+$/.test(cleanPath))
          ) {
            req.url = '/product-materials.html' + qs;
          } else if (cleanPath === '/contact') {
            req.url = '/contact.html' + qs;
          } else if (cleanPath === '/certificate' || cleanPath === '/certificates') {
            req.url = '/certificate.html' + qs;
          } else if (cleanPath === '/get-quote' || cleanPath === '/rfq') {
            req.url = '/get-quote.html' + qs;
          } else if (cleanPath === '/about') {
            req.url = '/about.html' + qs;
          } else if (
            cleanPath === '/dimensions' ||
            (cleanPath.startsWith('/dimensions/') && !/\.\w+$/.test(cleanPath))
          ) {
            req.url = '/dimensions.html' + qs;
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url || '';
          const cleanPath = rawUrl.split('?')[0].replace(/\/+$/, '') || '/';
          const queryIndex = rawUrl.indexOf('?');
          const qs = queryIndex !== -1 ? rawUrl.slice(queryIndex) : '';

          if (
            cleanPath === '/products' ||
            cleanPath === '/product' ||
            (cleanPath.startsWith('/products/') && !/\.\w+$/.test(cleanPath)) ||
            (cleanPath.startsWith('/product/') && !/\.\w+$/.test(cleanPath)) ||
            cleanPath === '/materials' ||
            cleanPath === '/material' ||
            (cleanPath.startsWith('/materials/') && !/\.\w+$/.test(cleanPath)) ||
            (cleanPath.startsWith('/material/') && !/\.\w+$/.test(cleanPath))
          ) {
            req.url = '/product-materials.html' + qs;
          } else if (cleanPath === '/contact') {
            req.url = '/contact.html' + qs;
          } else if (cleanPath === '/certificate' || cleanPath === '/certificates') {
            req.url = '/certificate.html' + qs;
          } else if (cleanPath === '/get-quote' || cleanPath === '/rfq') {
            req.url = '/get-quote.html' + qs;
          } else if (cleanPath === '/about') {
            req.url = '/about.html' + qs;
          } else if (
            cleanPath === '/dimensions' ||
            (cleanPath.startsWith('/dimensions/') && !/\.\w+$/.test(cleanPath))
          ) {
            req.url = '/dimensions.html' + qs;
          }
          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        productMaterials: resolve(__dirname, 'product-materials.html'),
        materials: resolve(__dirname, 'materials.html'),
        contact: resolve(__dirname, 'contact.html'),
        getQuote: resolve(__dirname, 'get-quote.html'),
        certificate: resolve(__dirname, 'certificate.html'),
        dimensions: resolve(__dirname, 'dimensions.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});
