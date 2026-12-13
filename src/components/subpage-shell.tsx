'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { FlowerMark, SiteNavbar } from '@/components/site-navbar'
import { useLocale } from '@/components/locale-provider'

export function SubpageShell({
  title,
  titleEn,
  subtitle,
  subtitleEn,
  children,
}: {
  title: string
  titleEn?: string
  subtitle: ReactNode
  subtitleEn?: ReactNode
  children: ReactNode
}) {
  const { locale } = useLocale()
  const isEn = locale === 'en'

  return (
    <div className="mx-auto min-h-dvh w-full max-w-[1160px] px-4 sm:px-7 lg:px-10">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-on-primary focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {isEn ? 'Skip to main content' : '跳到主要内容'}
      </a>

      <SiteNavbar />

      <main id="main-content" tabIndex={-1} className="space-y-8 pt-6 sm:space-y-10 sm:pt-10">
        <section className="rounded-[32px] bg-surface-container-lowest px-6 py-8 sm:rounded-[40px] sm:px-10 sm:py-12 dark:bg-surface-container-low">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-3xl font-bold tracking-[-0.04em] text-on-surface sm:text-5xl">
              {isEn && titleEn ? titleEn : title}
            </h1>
            <Link
              href="/"
              className="m3-state-layer inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-surface-container px-3.5 text-xs font-semibold text-on-surface-variant transition-colors hover:text-on-surface"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              {isEn ? 'Home' : '返回首页'}
            </Link>
          </div>
          <p className="mt-4 max-w-2xl text-base leading-8 text-on-surface-variant">
            {isEn && subtitleEn ? subtitleEn : subtitle}
          </p>
        </section>

        {children}
      </main>

      <footer className="m3-mobile-footer-clear flex items-center justify-center gap-2 pt-10 text-center text-sm text-on-surface-variant sm:pt-14">
        <FlowerMark className="size-4 text-primary" />
        <span>{isEn ? '© 2026 Nora' : '© 2026 Nora 的个人空间'}</span>
      </footer>
    </div>
  )
}
