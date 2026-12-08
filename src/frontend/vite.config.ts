/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Mêmes en-têtes de sécurité qu'en production (Azure Static Web Apps),
// appliqués à « npm run preview » pour tester la CSP sur le build.
const { globalHeaders } = JSON.parse(
    readFileSync(new URL('./staticwebapp.config.json', import.meta.url), 'utf-8')
) as { globalHeaders: Record<string, string> };

export default defineConfig({
    plugins: [react()],
    build: {
        // Dossier attendu par le workflow de déploiement (output_location).
        outDir: 'build',
        // Les source maps ne sont pas publiées : elles exposeraient tout le code source en production.
        sourcemap: false,
    },
    preview: {
        headers: globalHeaders,
    },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/setupTests.ts',
    },
});
