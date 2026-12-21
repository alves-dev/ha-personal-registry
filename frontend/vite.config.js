import { defineConfig } from 'vite';
export default defineConfig({build:{lib:{entry:{'personal-registry':'src/panel.ts','personal-registry-card':'src/card.ts'},formats:['es'],fileName:(_,entryName)=> `${entryName}.js`},rollupOptions:{output:{chunkFileNames:'[name].js'}},outDir:'../custom_components/personal_registry/frontend',emptyOutDir:false}});
