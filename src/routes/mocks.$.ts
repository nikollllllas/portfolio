import { createFileRoute } from '@tanstack/react-router'
import html from '../mocks.html?raw'

// Built SPA from the mockups project (`pnpm run publicar` there). Static files
// live in public/mocks; every other /mocks URL gets the HTML so deep links work.
export const Route = createFileRoute('/mocks/$')({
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
