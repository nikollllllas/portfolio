import { createFileRoute } from '@tanstack/react-router'
import html from '../terezinha.html?raw'

// Built SPA from the catalogo-terezinha project (`pnpm run publicar` there). Static files
// live in public/terezinha; every other /terezinha URL gets the HTML so deep links work.
export const Route = createFileRoute('/terezinha/$')({
  server: {
    handlers: {
      GET: () =>
        new Response(html, {
          headers: {
            'content-type': 'text/html; charset=utf-8',
            'x-robots-tag': 'noindex',
          },
        }),
    },
  },
})
