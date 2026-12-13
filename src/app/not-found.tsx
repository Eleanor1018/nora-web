'use client'

import Link from 'next/link'
import { ArrowLeft, BookOpenText } from 'lucide-react'
import { FlowerMark, SiteNavbar } from '@/components/site-navbar'
import { useLocale } from '@/components/locale-provider'

export default function NotFound() {
  const { locale } = useLocale()
  const isEn = locale === 'en'

  return (
    <div className="mx-auto min-h-dvh w-full max-w-[1160px] px-4 sm:px-7 lg:px-10">
      <SiteNavbar />

      <main id="main-content" tabIndex={-1} className="pt-10 sm:pt-16">
        <section className="mx-auto flex max-w-xl flex-col items-center rounded-[32px] bg-surface-container-lowest px-6 py-12 text-center sm:rounded-[40px] sm:px-10 sm:py-16 dark:bg-surface-container-low">
          <span className="grid size-16 place-items-center rounded-[22px] bg-primary-container text-primary">
            <FlowerMark className="size-9" />
          </span>
          <p className="mt-5 font-display text-sm font-semibold tracking-widest text-primary">404</p>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-on-surface sm:text-3xl">
            {isEn ? 'Page not found' : '这个页面走丢了'}
          </h1>
          <p className="mt-3 text-sm leading-7 text-on-surface-variant">
            {isEn
              ? 'The link may have moved or no longer exists. You can head back home or browse the articles.'
              : '链接可能已经搬家或不存在了，可以返回首页，或者去文章列表看看。'}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="m3-state-layer inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {isEn ? 'Back to Home' : '返回首页'}
            </Link>
            <Link
              href="/posts"
              className="m3-state-layer inline-flex h-10 items-center gap-1.5 rounded-full bg-surface-container px-5 text-sm font-semibold text-on-surface"
            >
              <BookOpenText className="size-4" aria-hidden="true" />
              {isEn ? 'Browse Articles' : '浏览文章'}
            </Link>
          </div>
        </section>
      </main>

      <footer className="m3-mobile-footer-clear flex items-center justify-center gap-2 pt-10 text-center text-sm text-on-surface-variant sm:pt-14">
        <FlowerMark className="size-4 text-primary" />
        <span>{isEn ? '© 2026 Nora' : '© 2026 Nora 的个人空间'}</span>
      </footer>
    </div>
  )
}
