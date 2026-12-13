'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, UserRound } from 'lucide-react'
import type { ArticleSummary } from '@/data/site'
import { formatArticleDate, getArticleTagLabel } from '@/lib/articles'
import { FlowerMark, SiteNavbar } from '@/components/site-navbar'
import { useLocale } from '@/components/locale-provider'

type AdjacentArticle = Pick<ArticleSummary, 'slug' | 'title' | 'title_en'>

export function ArticleDetail({
  article,
  zhBody,
  enBody,
  prevArticle,
  nextArticle,
}: {
  article: ArticleSummary
  zhBody: ReactNode
  enBody: ReactNode
  prevArticle: AdjacentArticle | null
  nextArticle: AdjacentArticle | null
}) {
  const { locale } = useLocale()
  const isEn = locale === 'en'
  const displayTag = getArticleTagLabel(article.tag, locale)
  const displayTitle = isEn ? article.title_en : article.title
  const displaySummary = isEn ? article.summary_en : article.summary
  const displayMinutes = isEn ? article.readingMinutes_en : article.readingMinutes
  const displayAuthor = isEn ? 'Nora' : (article.author || '雪雁')
  const contentLang = isEn ? 'en' : 'zh-CN'

  return (
    <div className="mx-auto min-h-dvh w-full max-w-[1160px] px-4 sm:px-7 lg:px-10">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-on-primary focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {isEn ? 'Skip to main content' : '跳到主要内容'}
      </a>

      <SiteNavbar />

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[840px] space-y-6 pt-7 sm:space-y-8 sm:pt-10">
        <article className="space-y-6 sm:space-y-8">
          <header className="rounded-[32px] bg-surface-container-lowest px-6 py-7 sm:rounded-[40px] sm:px-10 sm:py-10 dark:bg-surface-container-low">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/posts"
                className="m3-state-layer inline-flex h-9 items-center gap-1.5 rounded-full bg-surface-container px-3.5 text-xs font-semibold text-on-surface-variant transition-colors hover:text-on-surface"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                {isEn ? 'All Articles' : '返回文章列表'}
              </Link>

              {article.source_url && (
                <a
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m3-state-layer inline-flex h-9 items-center gap-1.5 rounded-full bg-secondary-container px-3.5 text-xs font-semibold text-on-secondary-container"
                >
                  {isEn ? 'Original X Post' : '查看 X 原帖'}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-primary-container px-3 py-1 font-semibold text-on-primary-container">
                {displayTag}
              </span>
              <span className="inline-flex items-center gap-1 text-on-surface-variant">
                <UserRound className="size-3.5" aria-hidden="true" />
                {displayAuthor}
              </span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <time dateTime={article.created_at} className="text-on-surface-variant tabular-nums">
                {formatArticleDate(article.created_at, locale)}
              </time>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-on-surface-variant">
                <Clock3 className="size-3.5" aria-hidden="true" />
                {isEn ? `${displayMinutes} min read` : `约 ${displayMinutes} 分钟阅读`}
              </span>
            </div>

            <h1 lang={contentLang} className="mt-4 text-2xl leading-tight font-bold tracking-tight text-on-surface sm:text-4xl">
              {displayTitle}
            </h1>

            {displaySummary && (
              <p lang={contentLang} className="mt-4 rounded-[20px] bg-surface-container-low px-4 py-3.5 text-sm leading-7 text-on-surface-variant dark:bg-surface-container">
                {displaySummary}
              </p>
            )}
          </header>

          <div className="rounded-[32px] bg-surface-container-lowest px-6 py-8 sm:rounded-[40px] sm:px-10 sm:py-11 dark:bg-surface-container-low">
            {isEn ? enBody : zhBody}
          </div>
        </article>

        {(prevArticle || nextArticle) && (
          <nav
            aria-label={isEn ? 'Adjacent articles' : '相邻文章'}
            className="grid gap-3 sm:grid-cols-2"
          >
            {prevArticle ? (
              <Link
                href={`/posts/${prevArticle.slug}`}
                className="m3-state-layer group flex flex-col gap-1.5 rounded-[24px] bg-surface-container-low p-5 transition-colors hover:bg-surface-container"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant">
                  <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                  {isEn ? 'Newer' : '较新文章'}
                </span>
                <span lang={contentLang} className="text-sm font-semibold text-on-surface group-hover:text-primary">
                  {isEn ? prevArticle.title_en : prevArticle.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextArticle && (
              <Link
                href={`/posts/${nextArticle.slug}`}
                className="m3-state-layer group flex flex-col items-end gap-1.5 rounded-[24px] bg-surface-container-low p-5 text-right transition-colors hover:bg-surface-container"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant">
                  {isEn ? 'Older' : '较早文章'}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                <span lang={contentLang} className="text-sm font-semibold text-on-surface group-hover:text-primary">
                  {isEn ? nextArticle.title_en : nextArticle.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </main>

      <footer className="m3-mobile-footer-clear flex items-center justify-center gap-2 pt-10 text-center text-sm text-on-surface-variant sm:pt-14">
        <FlowerMark className="size-4 text-primary" />
        <span>{isEn ? '© 2026 Nora' : '© 2026 Nora 的个人空间'}</span>
      </footer>
    </div>
  )
}
