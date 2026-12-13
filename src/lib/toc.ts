import type { Element, Root } from 'hast'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import { visit } from 'unist-util-visit'

export type TocItem = {
  id: string
  text: string
  level: 2 | 3
}

export type TocPrefix = 'zh-' | 'en-'

export type ArticleLanguage = 'zh-CN' | 'en'

export function getTocPrefix(lang: ArticleLanguage): TocPrefix {
  return lang === 'en' ? 'en-' : 'zh-'
}

/** Extract visible heading text from the parsed HTML syntax tree. */
function getHeadingText(element: Element): string {
  return element.children
    .map((child): string => {
      if (child.type === 'text') return child.value
      if (child.type !== 'element') return ''

      if (child.tagName === 'img') {
        return typeof child.properties.alt === 'string' ? child.properties.alt : ''
      }

      if (child.tagName === 'br') return ' '
      if (child.tagName === 'sup' && child.children.some(
        (node) => node.type === 'element' && node.properties.dataFootnoteRef !== undefined,
      )) return ''

      return getHeadingText(child)
    })
    .join('')
}

/**
 * Both TOC extraction and ReactMarkdown rendering use this exact traversal.
 * The counter belongs to one document transformation, so concurrent server
 * renders and repeated transformations cannot affect another document.
 */
function indexHeadings(tree: Root, prefix: TocPrefix): TocItem[] {
  const items: TocItem[] = []

  visit(tree, 'element', (node) => {
    const { tagName } = node
    if (tagName !== 'h1' && tagName !== 'h2' && tagName !== 'h3') return

    // Preserve the generated accessibility heading used by GFM footnotes.
    if (node.properties.id === 'footnote-label') return

    const index = items.length + 1
    const id = `${prefix}sec-${index}`
    const level: TocItem['level'] = tagName === 'h3' ? 3 : 2
    const label = getHeadingText(node).replace(/\s+/gu, ' ').trim()
    const text = label || (prefix === 'en-' ? `Section ${index}` : `第 ${index} 节`)

    node.properties.id = id
    items.push({ id, text, level })
  })

  return items
}

/** Rehype plugin used by the MarkdownArticle Server Component. */
export function rehypeArticleHeadings(options: { prefix: TocPrefix }) {
  return (tree: Root): void => {
    indexHeadings(tree, options.prefix)
  }
}

/**
 * Mirrors ReactMarkdown's Markdown → GFM → HAST pipeline.
 * Fenced code, escaped Markdown, Setext headings and inline formatting are
 * interpreted by the Markdown parser before headings are indexed.
 */
export function extractArticleToc(markdown: string, prefix: TocPrefix): TocItem[] {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })

  const tree = processor.runSync(processor.parse(markdown))
  return indexHeadings(tree, prefix)
}
