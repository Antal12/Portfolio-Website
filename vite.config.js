// GALAT (Aapke error ke hisaab se):
// import react from '@reactjs/plugin-react'

// SAHI (Ye use karein):
import react from '@vitejs/plugin-react' 
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})