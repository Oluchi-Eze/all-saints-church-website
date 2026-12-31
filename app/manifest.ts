import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "All Saints' Church Admin",
    short_name: 'ASC Admin',
    description: 'Publish sermons and updates to allsaints.nace-netherlands.org',
    start_url: '/admin/sermons',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#1e3a8a',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}