import type { MetadataRoute } from 'next'
import { getArticleSummaries } from '@/data/site'
import { SITE_URL } from '@/lib/metadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/lycoris` },
    { url: `${SITE_URL}/posts` },
    ...getArticleSummaries().map((article) => ({
      url: `${SITE_URL}/posts/${article.slug}`,
      lastModified: article.created_at,
    })),
  ]
}
