import type { Locale } from '@/components/locale-provider'

const tagEnMap: Record<string, string> = {
  'HRT 科普': 'HRT Guide',
  '心理自助': 'Mental Health',
  '随笔': 'Essay',
}

export function formatArticleDate(value: string, locale: Locale): string {
  const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)
    ? `${value.replace(' ', 'T')}Z`
    : value
  const date = new Date(normalized)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function estimateReadingMinutes(content: string): number {
  const plain = content
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '') // strip markdown images
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // keep link text, drop URLs
    .replace(/https?:\/\/\S+/g, '') // strip bare URLs
    .replace(/[#*`\[\]()!>|-]/g, '')
    .replace(/\s+/g, '')
  return Math.max(2, Math.round(plain.length / 420))
}

export function getArticleTagLabel(tag: string, locale: Locale): string {
  return locale === 'en' ? (tagEnMap[tag] ?? tag) : tag
}
