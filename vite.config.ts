import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'

// Keep recognition local. Tesseract loads these filenames relative to its worker paths.
function copyOcrAssets() {
  mkdirSync('public/ocr', { recursive: true })
  for (const file of [
    'tesseract.js/dist/worker.min.js',
    'tesseract.js-core/tesseract-core-lstm.wasm.js',
    '@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz',
  ])
    copyFileSync('node_modules/' + file, 'public/ocr/' + file.split('/').at(-1))
}

export default defineConfig({
  plugins: [react(), { name: 'copy-ocr-assets', buildStart: copyOcrAssets }],
  build: { target: 'es2022' },
})
