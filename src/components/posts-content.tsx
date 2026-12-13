'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, BookOpenText, Clock3 } from 'lucide-react'
import type { ArticleSummary } from '@/data/site'
import { formatArticleDate, getArticleTagLabel } from '@/lib/articles'
import { SubpageShell } from '@/components/subpage-shell'
import { useLocale } from '@/components/locale-provider'
import { cn } from '@/lib/utils'

export function PostsContent({ articles }: { articles: ArticleSummary[] }) {
  const { locale } = useLocale()
  const isEn = locale === 'en'
  const [selectedTag, setSelectedTag] = useState<string>('all')

  const tags = useMemo(() => {
    const counts = new Map<string, number>()
    for (const article of articles) {
      counts.set(article.tag, (counts.get(article.tag) ?? 0) + 1)
    }
    return Array.from(counts.entries())
  }, [articles])

  const visibleArticles =
    selectedTag === 'all' ? articles : articles.filter((a) => a.tag === selectedTag)

  return (
    <SubpageShell
      title="文章"
      titleEn="Articles"
      subtitle="Nora的文章合集，内含HRT攻略和科普文章"
      subtitleEn="Nora's collection of articles, including HRT guides and science explainers."
    >
      <section className="space-y-5">
        {tags.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 px-1">
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              aria-pressed={selectedTag === 'all'}
              className={cn(
                'm3-state-layer inline-flex h-9 items-center rounded-full px-4 text-xs font-semibold transition-colors',
                selectedTag === 'all'
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface',
              )}
            >
              {isEn ? `All (${articles.length})` : `全部 (${articles.length})`}
            </button>
            {tags.map(([tag, count]) => {
              const active = selectedTag === tag
              const label = getArticleTagLabel(tag, locale)
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  aria-pressed={active}
                  className={cn(
                    'm3-state-layer inline-flex h-9 items-center rounded-full px-4 text-xs font-semibold transition-colors',
                    active
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface',
                  )}
                >
                  {label} ({count})
                </button>
              )
            })}
          </div>
        )}

        <div className="grid gap-4">
          {visibleArticles.map((article) => {
            const displayTag = getArticleTagLabel(article.tag, locale)
            return (
              <Link
                key={article.id}
                href={`/posts/${article.slug}`}
                className="m3-state-layer group block rounded-[28px] bg-surface-container-lowest p-6 transition-[transform,background-color] duration-300 ease-m3 hover:-translate-y-0.5 hover:bg-surface-container-low sm:p-8 dark:bg-surface-container-low dark:hover:bg-surface-container"
              >
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="rounded-full bg-primary-container px-3 py-1 font-semibold text-on-primary-container">
                    {displayTag}
                  </span>
                  <time dateTime={article.created_at} className="text-on-surface-variant tabular-nums">
                    {formatArticleDate(article.created_at, locale)}
                  </time>
                  <span className="text-outline-variant" aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-on-surface-variant">
                    <Clock3 className="size-3.5" aria-hidden="true" />
                    {isEn ? `${article.readingMinutes} min read` : `约 ${article.readingMinutes} 分钟`}
                  </span>
                  {isEn && (
                    <>
                      <span className="text-outline-variant" aria-hidden="true">·</span>
                      <span className="text-on-surface-variant">Chinese</span>
                    </>
                  )}
                </div>

                <h2 lang="zh-CN" className="mt-4 text-xl font-semibold tracking-tight text-on-surface transition-colors group-hover:text-primary sm:text-2xl">
                  {article.title}
                </h2>

                {article.summary && (
                  <p lang="zh-CN" className="mt-2.5 max-w-3xl text-[0.95rem] leading-7 text-on-surface-variant">
                    {article.summary}
                  </p>
                )}

                <div className="mt-5 flex items-center justify-between text-xs font-semibold text-primary">
                  <span lang="zh-CN" className="inline-flex items-center gap-1.5 font-normal text-on-surface-variant">
                    <BookOpenText className="size-3.5 text-primary" aria-hidden="true" />
                    {isEn ? `By ${article.author || 'Nora'}` : `作者：${article.author || '雪雁'}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    {isEn ? 'Read article' : '阅读全文'}
                    <ArrowRight className="size-4 transition-transform duration-300 ease-m3 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )
          })}

          {visibleArticles.length === 0 && (
            <div className="rounded-[28px] bg-surface-container-low px-6 py-12 text-center text-sm text-on-surface-variant">
              {isEn ? 'No articles in this category yet.' : '这个分类下暂时还没有文章。'}
            </div>
          )}
        </div>
      </section>
    </SubpageShell>
  )
}
