import { defineConfig } from 'vite';
export default defineConfig({build:{lib:{entry:'src/panel.ts',formats:['es'],fileName:()=> 'personal-registry.js'},outDir:'../custom_components/personal_registry/frontend',emptyOutDir:false}});
