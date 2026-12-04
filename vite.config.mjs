import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(new URL('./index.html', import.meta.url)),
                store: fileURLToPath(new URL('./store.html', import.meta.url)),
                contact: fileURLToPath(new URL('./contact-us.html', import.meta.url)),
            },
        },
    },
});
