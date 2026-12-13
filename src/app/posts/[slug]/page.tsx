import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getArticleBySlug, getArticleSummaries } from '@/data/site'
import { SITE_NAME } from '@/lib/metadata'
import { extractArticleToc, getTocPrefix } from '@/lib/toc'
import { ArticleDetail } from '@/components/article-detail'
import { MarkdownArticle } from '@/components/markdown-article'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getArticleSummaries().map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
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

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const all = getArticleSummaries()
  const idx = all.findIndex((item) => item.slug === slug)
  const prevArticle =
    idx > 0
      ? { slug: all[idx - 1].slug, title: all[idx - 1].title, title_en: all[idx - 1].title_en }
      : null
  const nextArticle =
    idx >= 0 && idx < all.length - 1
      ? { slug: all[idx + 1].slug, title: all[idx + 1].title, title_en: all[idx + 1].title_en }
      : null

  const { content, content_en, ...articleSummary } = article

  // Parsing stays on the server. Only serializable heading data and the
  // pre-rendered React Server Component slots cross the client boundary.
  const zhToc = extractArticleToc(content, getTocPrefix('zh-CN'))
  const enToc = extractArticleToc(content_en, getTocPrefix('en'))

  return (
    <ArticleDetail
      key={article.slug}
      article={articleSummary}
      zhBody={<MarkdownArticle content={content} lang="zh-CN" />}
      enBody={<MarkdownArticle content={content_en} lang="en" />}
      zhToc={zhToc}
      enToc={enToc}
      prevArticle={prevArticle}
      nextArticle={nextArticle}
    />
  )
}
