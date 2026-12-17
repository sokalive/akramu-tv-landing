import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'akramu-fast-play-redirect',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          return html.replace(
            /<script type="module"[^>]*src="[^"]*"><\/script>\s*/g,
            '',
          )
        },
      },
    },
  ],
})
