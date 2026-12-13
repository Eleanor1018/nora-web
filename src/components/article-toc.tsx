'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { ArrowUp, ListTree, X } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type RefObject,
} from 'react'
import type { ArticleLanguage, TocItem } from '@/lib/toc'
import { cn } from '@/lib/utils'

interface ArticleTocProps {
  items: readonly TocItem[]
  articleRef: RefObject<HTMLElement | null>
  lang: ArticleLanguage
}

interface ReadingState {
  activeId: string
  progress: number
}

interface HeadingTarget {
  id: string
  element: HTMLElement
}

const labels = {
  'zh-CN': {
    contents: '目录',
    progress: '阅读进度',
    backToTop: '回到顶部',
    close: '关闭目录',
    description: '选择章节以跳转到对应的正文位置。',
  },
  en: {
    contents: 'Contents',
    progress: 'Reading progress',
    backToTop: 'Back to top',
    close: 'Close contents',
    description: 'Choose a section to jump to its heading in the article.',
  },
} as const

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'instant'
    : 'smooth'
}

function getHeadingElement(article: HTMLElement, id: string): HTMLElement | null {
  const element = document.getElementById(id)

  if (!element || !article.contains(element)) return null
  if (element.tagName !== 'H2' && element.tagName !== 'H3') return null

  return element
}

function useReadingState(
  items: readonly TocItem[],
  articleRef: RefObject<HTMLElement | null>,
): ReadingState {
  const [state, setState] = useState<ReadingState>(() => ({
    activeId: items[0]?.id ?? '',
    progress: 0,
  }))

  useEffect(() => {
    const article = articleRef.current
    if (!article || items.length < 2) return

    let frame: number | null = null
    let disposed = false
    let targets: HeadingTarget[] = []
    let offsets: number[] = []
    let activationOffset = 0
    let needsMeasurement = true
    let lastProgress = -1
    let lastActiveId = ''

    function measure() {
      if (!article) return

      const articleTop = article.getBoundingClientRect().top
      const styles = window.getComputedStyle(document.documentElement)
      const scrollPadding = Number.parseFloat(styles.scrollPaddingTop)

      // Match the global scroll-padding-top used by anchor navigation.
      activationOffset = (Number.isFinite(scrollPadding) ? scrollPadding : 0) + 8

      targets = items.flatMap((item): HeadingTarget[] => {
        const element = getHeadingElement(article, item.id)
        return element ? [{ id: item.id, element }] : []
      })

      offsets = targets.map(({ element }) => (
        element.getBoundingClientRect().top - articleTop
      ))
      needsMeasurement = false
    }

    function update() {
      frame = null
      if (disposed || !article) return

      if (needsMeasurement) measure()

      const rect = article.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const distance = rect.height - viewportHeight
      const reachedEnd = rect.bottom <= viewportHeight + 1

      let progress: number
      if (distance <= 0) {
        progress = reachedEnd ? 100 : 0
      } else if (reachedEnd) {
        progress = 100
      } else {
        progress = Math.max(0, Math.min(99, Math.floor((-rect.top / distance) * 100)))
      }

      let activeId = targets[0]?.id ?? ''

      if (targets.length > 0) {
        if (reachedEnd) {
          activeId = targets[targets.length - 1].id
        } else {
          const readingPosition = activationOffset - rect.top

          // Find the last heading above the reading line in O(log n).
          // The result is independent of the direction of scrolling.
          let low = 0
          let high = offsets.length - 1
          let current = 0

          while (low <= high) {
            const middle = Math.floor((low + high) / 2)
            if (offsets[middle] <= readingPosition) {
              current = middle
              low = middle + 1
            } else {
              high = middle - 1
            }
          }

          activeId = targets[current].id
        }
      }

      if (progress === lastProgress && activeId === lastActiveId) return

      lastProgress = progress
      lastActiveId = activeId
      setState((previous) => (
        previous.progress === progress && previous.activeId === activeId
          ? previous
          : { progress, activeId }
      ))
    }

    function scheduleUpdate() {
      if (disposed || frame !== null) return
      frame = window.requestAnimationFrame(update)
    }

    function invalidateMeasurements() {
      needsMeasurement = true
      scheduleUpdate()
    }

    const resizeObserver = new ResizeObserver(invalidateMeasurements)
    resizeObserver.observe(article)

    const body = article.querySelector('.m3-article')
    if (body) resizeObserver.observe(body)

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', invalidateMeasurements, { passive: true })
    window.addEventListener('pageshow', invalidateMeasurements)
    window.visualViewport?.addEventListener('resize', invalidateMeasurements)
    article.addEventListener('load', invalidateMeasurements, true)
    document.fonts?.addEventListener('loadingdone', invalidateMeasurements)

    scheduleUpdate()

    return () => {
      disposed = true
      if (frame !== null) window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', invalidateMeasurements)
      window.removeEventListener('pageshow', invalidateMeasurements)
      window.visualViewport?.removeEventListener('resize', invalidateMeasurements)
      article.removeEventListener('load', invalidateMeasurements, true)
      document.fonts?.removeEventListener('loadingdone', invalidateMeasurements)
    }
  }, [articleRef, items])

  return state
}

function ProgressBar({
  progress,
  label,
}: {
  progress: number
  label: string
}) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="h-1.5 overflow-hidden rounded-full bg-primary-container"
    >
      <div
        aria-hidden="true"
        className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-150 ease-m3 motion-reduce:transition-none"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  )
}

function ProgressPill({ progress }: { progress: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex min-w-12 shrink-0 items-center justify-center rounded-full bg-primary-container px-2.5 py-1 text-xs font-semibold text-on-primary-container tabular-nums"
    >
      {progress}%
    </span>
  )
}

interface TocListProps {
  items: readonly TocItem[]
  activeId: string
  label: string
  variant: 'rail' | 'sheet'
  onNavigate: (id: string) => void
}

function TocList({ items, activeId, label, variant, onNavigate }: TocListProps) {
  const listRef = useRef<HTMLElement>(null)
  const activeRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const list = listRef.current
    const active = activeRef.current
    if (!list || !active) return

    let frame: number | null = null

    function revealActiveItem() {
      if (!list || !active || list.clientHeight === 0) return

      // Preserve keyboard users' position while they explore other links.
      if (list.contains(document.activeElement) && document.activeElement !== active) return

      const listRect = list.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      const padding = 8
      const top = listRect.top + padding
      const bottom = listRect.bottom - padding
      let delta = 0

      if (activeRect.top < top) {
        delta = activeRect.top - top
      } else if (activeRect.bottom > bottom) {
        delta = activeRect.bottom - bottom
      }

      if (delta !== 0) {
        // Scroll this container only. Calling scrollIntoView here could move
        // the article itself and create a scrollspy feedback loop.
        list.scrollTo({
          top: list.scrollTop + delta,
          behavior: variant === 'sheet' ? 'instant' : getScrollBehavior(),
        })
      }
    }

    function scheduleReveal() {
      if (frame !== null) window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(revealActiveItem)
    }

    const observer = new ResizeObserver(scheduleReveal)
    observer.observe(list)
    scheduleReveal()

    return () => {
      observer.disconnect()
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [activeId, variant, items])

  function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    onNavigate(id)
  }

  return (
    <nav
      ref={listRef}
      aria-label={label}
      className={cn(
        'min-h-0 overflow-y-auto overscroll-contain px-1 py-2 [scrollbar-width:thin]',
        variant === 'rail' ? 'max-h-[calc(100dvh-16rem)]' : 'flex-1',
      )}
    >
      <ul className="space-y-1">
        {items.map((item) => {
          const active = item.id === activeId
          const nested = item.level === 3

          return (
            <li key={item.id} className={nested ? 'pl-4' : undefined}>
              <a
                ref={active ? activeRef : undefined}
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                onClick={(event) => handleClick(event, item.id)}
                className={cn(
                  'm3-state-layer flex min-h-12 items-center gap-2 rounded-full py-2.5 pr-3 pl-2.5 text-left leading-5 transition-colors duration-200 ease-m3 focus-visible:outline-offset-[-3px]',
                  nested ? 'text-[0.8125rem]' : 'text-sm',
                  active
                    ? 'bg-secondary-container font-semibold text-on-secondary-container'
                    : 'font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'w-1 shrink-0 rounded-full bg-primary transition-[height,opacity] duration-200 ease-m3',
                    active ? 'h-4 opacity-100' : 'h-1 opacity-0',
                  )}
                />
                <span className="m3-wrap min-w-0 flex-1">
                  {item.text}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function BackToTopButton({
  label,
  onClick,
}: {
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="m3-state-layer inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-secondary-container px-4 py-2.5 text-sm font-semibold text-on-secondary-container transition-colors"
    >
      <ArrowUp className="size-[18px]" aria-hidden="true" />
      {label}
    </button>
  )
}

type NavigationTarget = { kind: 'heading'; id: string } | { kind: 'top' }

function ArticleTocContent({ items, articleRef, lang }: ArticleTocProps) {
  const copy = labels[lang]
  const { activeId, progress } = useReadingState(items, articleRef)
  const [open, setOpen] = useState(false)
  const pendingNavigation = useRef<NavigationTarget | null>(null)
  const navigationFrame = useRef<number | null>(null)

  const navigate = useCallback((target: NavigationTarget) => {
    const article = articleRef.current
    if (!article) return

    if (target.kind === 'top') {
      const main = article.closest('main')
      main?.focus({ preventScroll: true })

      if (window.location.hash) {
        const url = new URL(window.location.href)
        url.hash = ''
        window.history.replaceState(window.history.state, '', url)
      }

      window.scrollTo({ top: 0, behavior: getScrollBehavior() })
      return
    }

    const heading = getHeadingElement(article, target.id)
    if (!heading) return

    const url = new URL(window.location.href)
    url.hash = target.id

    if (window.location.hash !== url.hash) {
      window.history.pushState(window.history.state, '', url)
    }

    heading.focus({ preventScroll: true })
    heading.scrollIntoView({
      behavior: getScrollBehavior(),
      block: 'start',
      inline: 'nearest',
    })
  }, [articleRef])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')

    function handleBreakpoint() {
      if (desktop.matches) {
        pendingNavigation.current = null
        setOpen(false)
      }
    }

    desktop.addEventListener('change', handleBreakpoint)

    return () => {
      desktop.removeEventListener('change', handleBreakpoint)
      pendingNavigation.current = null
      if (navigationFrame.current !== null) {
        window.cancelAnimationFrame(navigationFrame.current)
      }
    }
  }, [])

  function navigateFromSheet(target: NavigationTarget) {
    pendingNavigation.current = target
    setOpen(false)
  }

  return (
    <>
      <aside
        lang={lang}
        aria-label={copy.contents}
        className="sticky top-24 hidden w-[272px] shrink-0 self-start lg:block"
      >
        <div className="flex max-h-[calc(100dvh-7rem)] flex-col rounded-[28px] bg-surface-container-low p-4 dark:bg-surface-container-low">
          <div className="shrink-0 space-y-3 px-1 pt-1 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-container text-on-primary-container">
                <ListTree className="size-5" aria-hidden="true" />
              </span>
              <h2 className="min-w-0 flex-1 text-base font-semibold tracking-tight text-on-surface">
                {copy.contents}
              </h2>
              <ProgressPill progress={progress} />
            </div>
            <ProgressBar progress={progress} label={copy.progress} />
          </div>

          <TocList
            items={items}
            activeId={activeId}
            label={copy.contents}
            variant="rail"
            onNavigate={(id) => navigate({ kind: 'heading', id })}
          />

          <div className="mt-2 shrink-0 border-t border-outline-variant/50 pt-3">
            <BackToTopButton
              label={copy.backToTop}
              onClick={() => navigate({ kind: 'top' })}
            />
          </div>
        </div>
      </aside>

      <Dialog.Root
        open={open}
        onOpenChange={(nextOpen) => {
          if (nextOpen) pendingNavigation.current = null
          setOpen(nextOpen)
        }}
      >
        <Dialog.Trigger asChild>
          <button
            type="button"
            lang={lang}
            aria-label={`${copy.contents} · ${copy.progress} ${progress}%`}
            className="fixed right-4 bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] z-30 inline-flex min-h-14 items-center rounded-[18px] bg-primary-container text-on-primary-container shadow-md transition-shadow duration-200 ease-m3 hover:shadow-lg md:bottom-6 lg:hidden"
          >
            <span className="m3-state-layer inline-flex min-h-14 items-center gap-2.5 rounded-[18px] px-4">
              <ListTree className="size-[22px] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold">{copy.contents}</span>
              <span
                aria-hidden="true"
                className="inline-flex min-w-11 items-center justify-center rounded-full bg-surface-container-lowest px-2 py-1 text-xs font-semibold text-on-surface tabular-nums"
              >
                {progress}%
              </span>
            </span>
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim/45" />
          <Dialog.Content
            lang={lang}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[75dvh] w-full max-w-[680px] flex-col rounded-t-[28px] bg-surface-container-low px-5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] text-on-surface shadow-xl outline-none sm:px-6"
            onCloseAutoFocus={(event) => {
              const target = pendingNavigation.current
              if (!target) return

              // Restore focus to the destination after Radix releases its
              // focus trap and removes the body's scroll lock.
              event.preventDefault()
              pendingNavigation.current = null
              navigationFrame.current = window.requestAnimationFrame(() => {
                navigationFrame.current = null
                navigate(target)
              })
            }}
          >
            <div className="flex shrink-0 justify-center pt-3 pb-2" aria-hidden="true">
              <span className="h-1 w-8 rounded-full bg-primary/40" />
            </div>

            <div className="shrink-0 space-y-3 pb-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-container text-on-primary-container">
                  <ListTree className="size-[22px]" aria-hidden="true" />
                </span>

                <Dialog.Title className="min-w-0 flex-1 text-xl font-semibold tracking-tight text-on-surface">
                  {copy.contents}
                </Dialog.Title>

                <ProgressPill progress={progress} />

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label={copy.close}
                    className="m3-state-layer grid size-12 shrink-0 place-items-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container"
                  >
                    <X className="size-[22px]" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <Dialog.Description className="sr-only">
                {copy.description}
              </Dialog.Description>

              <ProgressBar progress={progress} label={copy.progress} />
            </div>

            <TocList
              items={items}
              activeId={activeId}
              label={copy.contents}
              variant="sheet"
              onNavigate={(id) => navigateFromSheet({ kind: 'heading', id })}
            />

            <div className="mt-2 shrink-0 border-t border-outline-variant/50 pt-3">
              <BackToTopButton
                label={copy.backToTop}
                onClick={() => navigateFromSheet({ kind: 'top' })}
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}

export function ArticleToc(props: ArticleTocProps) {
  if (props.items.length < 2) return null
  return <ArticleTocContent {...props} />
}
