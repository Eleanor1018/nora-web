import { SEED_ARTICLES } from '@/data/articles'
import { ARTICLE_TRANSLATIONS_EN } from '@/data/articles-en'
import { estimateEnglishReadingMinutes, estimateReadingMinutes } from '@/lib/articles'

export interface SiteProfile {
  id: number
  name: string
  headline: string
  bio: string
  status_text: string
  avatar_url: string
  updated_at: string
}

export interface SocialLink {
  id: number
  platform: 'x' | 'github' | 'youtube'
  label: string
  handle: string
  url: string
  description: string
  sort_order: number
}

export interface ArticleItem {
  id: number
  slug: string
  title: string
  title_en: string
  summary: string
  summary_en: string
  content: string
  content_en: string
  tag: string
  author: string
  source_url: string
  created_at: string
  readingMinutes: number
  readingMinutes_en: number
}

export type ArticleSummary = Omit<ArticleItem, 'content' | 'content_en'>

export interface SiteBundle {
  profile: SiteProfile
  socials: SocialLink[]
  articles: ArticleSummary[]
}

const SITE_PROFILE: SiteProfile = {
  id: 1,
  name: 'Nora',
  headline: "Hi, I'm Nora",
  bio: 'Software engineer, full-stack developer, loves cooking, and enjoys listening to Zhou Shen. Have a lovely girlfriend, Alicia.',
  status_text: '',
  avatar_url: '/avatar.jpg',
  updated_at: '2026-04-20T12:00:00.000Z',
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 1,
    platform: 'x',
    label: 'X',
    handle: '@EleanorAnatidae',
    url: 'https://x.com/EleanorAnatidae',
    description: '日常动态与碎碎念',
    sort_order: 1,
  },
  {
    id: 2,
    platform: 'github',
    label: 'GitHub',
    handle: '@Eleanor1018',
    url: 'https://github.com/Eleanor1018',
    description: '开源项目与代码仓库',
    sort_order: 2,
  },
  {
    id: 3,
    platform: 'youtube',
    label: 'YouTube',
    handle: '@Eleanor-z7x',
    url: 'https://www.youtube.com/@Eleanor-z7x',
    description: '视频收藏与分享',
    sort_order: 3,
  },
]

const ARTICLES: ArticleItem[] = [...SEED_ARTICLES]
  .sort((a, b) => b.created_at.localeCompare(a.created_at))
  .map((item, index) => {
    const en = ARTICLE_TRANSLATIONS_EN[item.slug]
    const contentEn = en?.content_en ?? item.content
    return {
      id: index + 1,
      ...item,
      title_en: en?.title_en ?? item.title,
      summary_en: en?.summary_en ?? item.summary,
      content_en: contentEn,
      readingMinutes: estimateReadingMinutes(item.content),
      readingMinutes_en: en
        ? estimateEnglishReadingMinutes(contentEn)
        : estimateReadingMinutes(item.content),
    }
  })

const ARTICLE_SUMMARIES: ArticleSummary[] = ARTICLES.map((article) => ({
  id: article.id,
  slug: article.slug,
  title: article.title,
  title_en: article.title_en,
  summary: article.summary,
  summary_en: article.summary_en,
  tag: article.tag,
  author: article.author,
  source_url: article.source_url,
  created_at: article.created_at,
  readingMinutes: article.readingMinutes,
  readingMinutes_en: article.readingMinutes_en,
}))

export function getSiteProfile(): SiteProfile {
  return SITE_PROFILE
}

export function getSocialLinks(): SocialLink[] {
  return SOCIAL_LINKS
}

export function getArticleSummaries(): ArticleSummary[] {
  return ARTICLE_SUMMARIES
}

export function getSiteBundle(articleLimit?: number): SiteBundle {
  return {
    profile: SITE_PROFILE,
    socials: SOCIAL_LINKS,
    articles:
      typeof articleLimit === 'number'
        ? ARTICLE_SUMMARIES.slice(0, articleLimit)
        : ARTICLE_SUMMARIES,
  }
}

export function getAllArticles(): ArticleItem[] {
  return ARTICLES
}

export function getArticleBySlug(slug: string): ArticleItem | null {
  return ARTICLES.find((item) => item.slug === slug) ?? null
}
