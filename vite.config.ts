import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

export default defineConfig({
    plugins: [
        react(),
        dts({
            insertTypesEntry: true,
            include: ['src']
        })
    ],
    build: {
        lib: {
            entry: 'src/index.ts',
            name: 'NexusUI',
            // Publicamos solo ESM para evitar `require(...)` (problemas con Turbopack/Next).
            formats: ['es'],
            fileName: () => 'index.js'
        },
        rollupOptions: {
            external: [
                'react',
                'react-dom',
                // Prevent bundling the CJS build of the JSX runtime, which injects a `require` shim
                // that Turbopack rejects ("dynamic usage of require is not supported").
                'react/jsx-runtime',
                'react/jsx-dev-runtime'
            ],
            output: {
                globals: {
                    react: 'React',
                    'react-dom': 'ReactDOM'
                }
            }
        },
        sourcemap: true,
        emptyOutDir: true
    }
})
