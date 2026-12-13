import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getArticleBySlug, getArticleSummaries } from '@/data/site'
import { SITE_NAME } from '@/lib/metadata'
import { ArticleDetail } from '@/components/article-detail'
import { MarkdownArticle } from '@/components/markdown-article'

export function generateStaticParams() {
  return getArticleSummaries().map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const title = `${article.title} · ${SITE_NAME}`
  const description = article.summary
  const url = `/posts/${article.slug}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      locale: 'zh_CN',
      url,
      title,
      description,
      publishedTime: article.created_at,
      authors: [article.author],
      images: [{ url: '/avatar.jpg', alt: article.title }],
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

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const all = getArticleSummaries()
  const idx = all.findIndex((item) => item.slug === slug)
  const prevArticle = idx > 0 ? { slug: all[idx - 1].slug, title: all[idx - 1].title } : null
  const nextArticle =
    idx >= 0 && idx < all.length - 1
      ? { slug: all[idx + 1].slug, title: all[idx + 1].title }
      : null

  const { content, ...articleSummary } = article

  return (
    <ArticleDetail
      article={articleSummary}
      prevArticle={prevArticle}
      nextArticle={nextArticle}
    >
      <MarkdownArticle content={content} />
    </ArticleDetail>
  )
}
