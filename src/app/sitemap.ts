import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://calmaria-demo.vercel.app', priority: 1 }]
}
