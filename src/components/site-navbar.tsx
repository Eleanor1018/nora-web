'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { BookOpenText, Flower2, House, Moon, Sun, UserRound } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { cn } from '@/lib/utils'

const gentleSpring = { type: 'spring', stiffness: 190, damping: 19, mass: 0.9 } as const

function setTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', dark ? '#141218' : '#FEF7FF')
  })
  try {
    localStorage.setItem('nora-theme', dark ? 'dark' : 'light')
  } catch {
    // ignore storage errors
  }
}

export function FlowerMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" className={className} aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <ellipse key={index} cx="20" cy="10.5" rx="6.6" ry="10.5" transform={`rotate(${index * 45} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5.2" fill="var(--primary-container)" />
    </svg>
  )
}

function ThemeSwitch() {
  const { locale } = useLocale()
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains('dark'))
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  const label = locale === 'en' ? 'Dark mode' : '深色模式'
  const title = locale === 'en'
    ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
    : (dark ? '切换到浅色模式' : '切换到深色模式')

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={title}
      className="group inline-flex h-10 w-14 shrink-0 items-center justify-center rounded-full md:h-11"
      onClick={() => setTheme(!document.documentElement.classList.contains('dark'))}
    >
      <span className="relative flex h-8 w-[52px] items-center rounded-full border-2 border-outline bg-surface-container-highest transition-colors dark:border-primary dark:bg-primary">
        <span className="absolute left-0.5 grid size-6 place-items-center rounded-full bg-outline text-surface transition-[transform,background-color] duration-300 ease-m3 group-hover:scale-110 dark:translate-x-5 dark:bg-on-primary dark:text-primary">
          <Sun className="size-4 dark:hidden" aria-hidden="true" />
          <Moon className="hidden size-4 dark:block" aria-hidden="true" />
        </span>
      </span>
    </button>
  )
}

function LocaleToggle() {
  const { locale, setLocale } = useLocale()

  return (
    <div
      role="group"
      aria-label={locale === 'en' ? 'Language switch' : '中英文切换'}
      className="inline-flex h-9 shrink-0 items-center rounded-full bg-surface-container p-1 md:h-10 dark:bg-surface-container-high"
    >
      <button
        type="button"
        lang="zh-CN"
        onClick={() => setLocale('zh')}
        aria-pressed={locale === 'zh'}
        className={cn(
          'm3-state-layer inline-flex h-full items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors md:px-3',
          locale === 'zh'
            ? 'bg-primary-container text-on-primary-container'
            : 'text-on-surface-variant hover:text-on-surface',
        )}
      >
        中
      </button>
      <button
        type="button"
        lang="en"
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        className={cn(
          'm3-state-layer inline-flex h-full items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors md:px-3',
          locale === 'en'
            ? 'bg-primary-container text-on-primary-container'
            : 'text-on-surface-variant hover:text-on-surface',
        )}
      >
        EN
      </button>
    </div>
  )
}

const desktopNavItems = [
  { href: '/posts', zh: '文章', en: 'Articles' },
  { href: '/lycoris', zh: '项目', en: 'Projects' },
  { href: '/about', zh: '关于Nora', en: 'About Nora' },
] as const

const mobileNavItems = [
  { href: '/', zh: '首页', en: 'Home', icon: House },
  { href: '/posts', zh: '文章', en: 'Articles', icon: BookOpenText },
  { href: '/lycoris', zh: '项目', en: 'Projects', icon: Flower2 },
  { href: '/about', zh: '关于', en: 'About', icon: UserRound },
] as const

function getRouteCurrent(pathname: string, href: string): 'page' | 'location' | undefined {
  if (pathname === href) return 'page'
  if (href !== '/' && pathname.startsWith(`${href}/`)) return 'location'
  return undefined
}

export function SiteNavbar() {
  const pathname = usePathname()
  const { locale } = useLocale()

  return (
    <>
      {/* Material Design 3 Top App Bar (Compact on mobile, pill navigation bar on desktop) */}
      <header className="m3-sticky-header sticky z-30 pt-1">
        <div className="m3-glass-pill flex h-14 flex-nowrap items-center justify-between gap-2 rounded-full border border-outline-variant/35 pr-2 pl-4 md:h-16 md:pr-2.5 md:pl-5 dark:bg-surface-container/95">
          <div className="flex min-w-0 items-center gap-3 md:gap-5">
            <Link
              href="/"
              aria-label={locale === 'en' ? 'Nora Home' : 'Nora 首页'}
              className="flex shrink-0 items-center gap-2 rounded-full text-primary"
            >
              <motion.span whileHover={{ rotate: 45 }} transition={gentleSpring}>
                <FlowerMark className="size-8 md:size-9" />
              </motion.span>
              <span className="font-display text-xl font-bold tracking-[-0.06em] md:text-2xl">Nora</span>
            </Link>

            <nav
              aria-label={locale === 'en' ? 'Primary navigation' : '主导航'}
              className="hidden items-center gap-1.5 md:flex"
            >
              {desktopNavItems.map((item) => {
                const current = getRouteCurrent(pathname, item.href)
                const active = Boolean(current)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={current}
                    className={cn(
                      'm3-state-layer inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors',
                      active
                        ? 'bg-secondary-container font-semibold text-on-secondary-container'
                        : 'text-on-surface-variant hover:text-on-surface',
                    )}
                  >
                    {locale === 'en' ? item.en : item.zh}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 md:gap-2">
            <LocaleToggle />
            <ThemeSwitch />
          </div>
        </div>
      </header>

      {/* Material Design 3 Bottom Navigation Bar for Compact / Mobile viewports */}
      <nav
        aria-label={locale === 'en' ? 'Bottom navigation' : '底部导航'}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant/45 bg-surface-container/95 backdrop-blur-xl md:hidden dark:bg-surface-container/95"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="mx-auto grid h-20 max-w-lg grid-cols-4 items-center px-2">
          {mobileNavItems.map((item) => {
            const Icon = item.icon
            const current = getRouteCurrent(pathname, item.href)
            const active = Boolean(current)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current}
                className="group flex h-full min-h-12 flex-col items-center justify-center gap-1 rounded-2xl focus-visible:outline-primary"
              >
                <span
                  className={cn(
                    'm3-state-layer relative flex h-8 w-16 items-center justify-center rounded-full transition-colors duration-200 ease-m3',
                    active
                      ? 'text-on-secondary-container'
                      : 'text-on-surface-variant group-hover:text-on-surface',
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="m3-nav-pill-in absolute inset-0 origin-center rounded-full bg-secondary-container"
                    />
                  )}
                  <Icon
                    className="relative z-10 size-[22px]"
                    strokeWidth={active ? 2.2 : 1.8}
                    aria-hidden="true"
                  />
                </span>
                <span
                  className={cn(
                    'text-[12px] leading-4 tracking-[0.01em] whitespace-nowrap transition-colors',
                    active ? 'font-semibold text-on-surface' : 'font-medium text-on-surface-variant',
                  )}
                >
                  {locale === 'en' ? item.en : item.zh}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
