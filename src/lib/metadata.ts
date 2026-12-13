import type { Metadata } from 'next'

export const SITE_URL = 'https://nora1018.com'
export const SITE_NAME = 'Nora'

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'zh_CN',
      url: path,
      title,
      description,
      images: [{ url: '/avatar.jpg', alt: "Nora's cat avatar" }],
    },
    twitter: {
      card: 'summary',
      creator: '@EleanorAnatidae',
      title,
      description,
      images: ['/avatar.jpg'],
    },
  }
}
