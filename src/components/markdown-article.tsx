import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { assetPath } from '@/lib/asset-path'

export function MarkdownArticle({
  content,
  lang = 'zh-CN',
}: {
  content: string
  lang?: 'zh-CN' | 'en'
}) {
  return (
    <div lang={lang} className="m3-article space-y-5 text-[1.02rem] leading-[1.95] text-on-surface">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h2 className="mt-10 mb-4 flex items-center gap-3 text-2xl font-bold tracking-tight text-on-surface first:mt-0 sm:text-[1.65rem]">
              <span className="h-6 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{children}</span>
            </h2>
          ),
          h2: ({ children }) => (
            <h2 className="mt-10 mb-4 flex items-center gap-3 text-xl font-bold tracking-tight text-on-surface first:mt-0 sm:text-2xl">
              <span className="h-6 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{children}</span>
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-7 mb-3 text-lg font-semibold tracking-tight text-on-surface sm:text-xl">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="m3-wrap leading-[1.95] text-on-surface/90">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-on-surface">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="text-on-surface-variant italic">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="my-4 list-disc space-y-2.5 pl-6 text-on-surface/90 marker:text-primary">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-4 list-decimal space-y-2.5 pl-6 text-on-surface/90 marker:font-semibold marker:text-primary">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="m3-wrap leading-[1.9] pl-1">{children}</li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 rounded-r-[20px] rounded-l-md border-l-4 border-primary bg-primary-container/40 px-5 py-4 text-[0.975rem] text-on-surface dark:bg-primary-container/25">
              {children}
            </blockquote>
          ),
          hr: () => (
            <hr className="my-9 border-0 border-t border-outline-variant/55" />
          ),
          a: ({ href, children }) => {
            const isExternal = typeof href === 'string' && /^https?:\/\//i.test(href)
            return (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="m3-wrap font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
              >
                {children}
              </a>
            )
          },
          pre: ({ children }) => (
            <pre className="my-5 max-w-full overflow-x-auto rounded-[18px] bg-surface-container-high p-4 text-sm leading-6 text-on-surface">
              {children}
            </pre>
          ),
          code: ({ children }) => (
            <code className="rounded-lg bg-surface-container-high px-1.5 py-0.5 font-mono text-[0.88em] text-on-surface">
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div
              role="region"
              aria-label={lang === 'en' ? 'Horizontally scrollable data table' : '可横向滚动的数据表格'}
              tabIndex={0}
              className="my-6 overflow-x-auto rounded-[22px] border border-outline-variant/45 bg-surface-container-lowest focus-visible:outline-primary dark:bg-surface-container"
            >
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-primary-container/55 text-on-primary-container dark:bg-primary-container/40">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-t border-outline-variant/35 px-4 py-3 text-on-surface/90">
              {children}
            </td>
          ),
          img: ({ src, alt }) => (
            <span className="my-6 flex flex-col items-center">
              <span className="inline-block overflow-hidden rounded-[22px] border border-outline-variant/35 bg-white p-3 shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={typeof src === 'string' ? assetPath(src) : ''}
                  alt={alt || ''}
                  className="max-h-[560px] w-auto max-w-full rounded-[14px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </span>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
