import type { MetadataRoute } from 'next';

// The web app manifest (/manifest.webmanifest): the name and the icons of MagicMood when the site is added to a home screen.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MagicMood',
    short_name: 'MagicMood',
    description: 'MagicMood, le serveur MCP de Moodle · the MCP server for Moodle (local_mcpcourse).',
    start_url: '/fr/',
    display: 'browser',
    background_color: '#210846',
    theme_color: '#210846',
    icons: [
      { src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { src: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
  };
}
