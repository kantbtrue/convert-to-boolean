/* eslint-disable no-undef */
import { resolve } from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
    build: {
        lib: {
            entry: resolve(__dirname, "src/index.ts"),
            name: "convertToBoolean",
            fileName: "convert-to-boolean"
        }
    },
  plugins: [
    dts({ rollupTypes: true }), // Bundles all types into a single .d.ts file
  ],
});
