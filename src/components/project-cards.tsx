'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cpu,
  ExternalLink,
  Globe,
  MapPin,
  Pause,
  Play,
  Radio,
  Terminal,
  WifiOff,
} from 'lucide-react'
import {
  PROJECTS,
  type ProjectHighlight,
  type ProjectItem,
  type ProjectPreview,
  type ProjectVideoClip,
} from '@/data/projects'
import { GitHubIcon } from '@/components/social-icons'
import { useLocale, type Locale } from '@/components/locale-provider'
import { assetPath } from '@/lib/asset-path'
import { cn } from '@/lib/utils'

const highlightIconMap = {
  map: MapPin,
  accessibility: Accessibility,
  offline: WifiOff,
  globe: Globe,
  cpu: Cpu,
  bot: Bot,
  radio: Radio,
  terminal: Terminal,
} satisfies Record<ProjectHighlight['icon'], typeof MapPin>

function ProjectIcon({ project, sizeClass = 'size-12 rounded-[16px]' }: { project: ProjectItem; sizeClass?: string }) {
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-surface-container-high shadow-xs ring-1 ring-outline-variant/35',
        sizeClass,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetPath(project.iconLight)}
        alt=""
        aria-hidden="true"
        className={cn('size-full object-cover', project.iconDark && 'dark:hidden')}
      />
      {project.iconDark && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={assetPath(project.iconDark)}
          alt=""
          aria-hidden="true"
          className="hidden size-full object-cover dark:block"
        />
      )}
    </span>
  )
}

function LoopingDemoVideo({
  clip,
  locale,
  className,
}: {
  clip: ProjectVideoClip
  locale: Locale
  className?: string
}) {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [inView, setInView] = useState(false)
  const [userPaused, setUserPaused] = useState<boolean | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const label = locale === 'en' ? clip.en : clip.zh
  const isEn = locale === 'en'

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const shouldAutoPlay = mounted && reduced === false
  const wantsPlay = userPaused === null ? shouldAutoPlay : !userPaused

  useEffect(() => {
    const video = videoRef.current
    if (!video || !mounted) return

    const syncPlayback = () => {
      if (wantsPlay && inView && !document.hidden) {
        video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
      } else {
        video.pause()
        setIsPlaying(false)
      }
    }

    syncPlayback()
    document.addEventListener('visibilitychange', syncPlayback)
    return () => document.removeEventListener('visibilitychange', syncPlayback)
  }, [wantsPlay, inView, mounted])

  function togglePlayback() {
    const currentlyPlaying = isPlaying || wantsPlay
    setUserPaused(currentlyPlaying)
  }

  return (
    <div ref={containerRef} className="relative size-full">
      {!mounted ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={assetPath(clip.poster)}
          alt={label}
          loading="lazy"
          decoding="async"
          className={cn('size-full object-cover', className)}
        />
      ) : (
        <video
          ref={videoRef}
          src={assetPath(clip.src)}
          poster={assetPath(clip.poster)}
          loop
          muted
          playsInline
          preload={inView ? 'metadata' : 'none'}
          aria-label={label}
          className={cn('size-full object-cover', className)}
        />
      )}

      {mounted && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying
              ? (isEn ? `Pause ${label}` : `暂停演示：${label}`)
              : (isEn ? `Play ${label}` : `播放演示：${label}`)
          }
          className="absolute right-2.5 bottom-2.5 z-10 inline-flex size-8 items-center justify-center rounded-full bg-white/90 text-[#1D1B20] shadow-xs backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-primary"
        >
          {isPlaying ? (
            <Pause className="size-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="size-3.5 fill-current pl-0.5" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  )
}

function CardPreviewMedia({
  preview,
  locale,
  href,
}: {
  preview: ProjectPreview
  locale: Locale
  href: string
}) {
  const isEn = locale === 'en'

  if (preview.kind === 'adaptive-image') {
    const lightSrc = assetPath(isEn ? preview.enLight : preview.zhLight)
    const darkSrc = assetPath(isEn ? preview.enDark : preview.zhDark)
    const alt = isEn ? preview.alt.en : preview.alt.zh

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/media relative block aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-outline-variant/40 bg-surface-container"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={lightSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-500 ease-m3 group-hover/media:scale-[1.02] dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={darkSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="hidden size-full object-cover object-top transition-transform duration-500 ease-m3 group-hover/media:scale-[1.02] dark:block"
        />
      </a>
    )
  }

  const featured = preview.clips[preview.featuredIndex] ?? preview.clips[0]
  const badge = isEn ? preview.badge.en : preview.badge.zh

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-outline-variant/40 bg-[#F4F6F4]">
      <LoopingDemoVideo clip={featured} locale={locale} />
      <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/88 px-2.5 py-1 text-[11px] font-semibold text-[#1D1B20] shadow-xs backdrop-blur-md">
        <Play className="size-2.5 fill-current text-primary" aria-hidden="true" />
        {badge}
      </span>
    </div>
  )
}

function ShowcasePreviewMedia({
  preview,
  locale,
  liveUrl,
}: {
  preview: ProjectPreview
  locale: Locale
  liveUrl: string
}) {
  const isEn = locale === 'en'

  if (preview.kind === 'adaptive-image') {
    const lightSrc = assetPath(isEn ? preview.enLight : preview.zhLight)
    const darkSrc = assetPath(isEn ? preview.enDark : preview.zhDark)
    const alt = isEn ? preview.alt.en : preview.alt.zh
    const caption = isEn ? preview.caption.en : preview.caption.zh

    return (
      <figure className="mt-6 space-y-2.5">
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/preview relative block aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-outline-variant/45 bg-surface-container"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightSrc}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-500 ease-m3 group-hover/preview:scale-[1.015] dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={darkSrc}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="hidden size-full object-cover object-top transition-transform duration-500 ease-m3 group-hover/preview:scale-[1.015] dark:block"
          />
        </a>
        <figcaption className="px-1 text-xs text-on-surface-variant">
          {caption}
        </figcaption>
      </figure>
    )
  }

  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
      {preview.clips.map((clip) => {
        const label = isEn ? clip.en : clip.zh
        return (
          <figure
            key={clip.src}
            className="relative overflow-hidden rounded-[22px] border border-outline-variant/45 bg-[#F4F6F4]"
          >
            <div className="aspect-[16/10] w-full">
              <LoopingDemoVideo clip={clip} locale={locale} />
            </div>
            <figcaption className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/88 px-3 py-1 text-xs font-semibold text-[#1D1B20] shadow-xs backdrop-blur-md">
              <Play className="size-3 fill-current text-primary" aria-hidden="true" />
              {label}
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}

export function OngoingProjectsSection({ locale }: { locale: Locale }) {
  const isEn = locale === 'en'

  return (
    <section aria-labelledby="ongoing-projects-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-3 px-2">
        <h2 id="ongoing-projects-heading" className="text-xl font-semibold tracking-tight text-on-surface sm:text-2xl">
          {isEn ? 'Ongoing Projects' : '正在做的项目'}
        </h2>
        <Link
          href="/lycoris"
          className="m3-state-layer inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-surface-container px-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary-container hover:text-on-primary-container"
        >
          {isEn ? 'Project details' : '查看详情'}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="rounded-[30px] bg-surface-container-low p-3 sm:rounded-[36px] sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 sm:gap-4">
          {PROJECTS.map((project) => {
            const copy = isEn ? project.en : project.zh
            const liveUrl = isEn ? project.homepageUrl.en : project.homepageUrl.zh
            const liveLabel = isEn ? project.homepageLabel.en : project.homepageLabel.zh

            return (
              <article
                key={project.id}
                className="flex h-full min-w-0 flex-col rounded-[24px] bg-surface-container-lowest p-4 transition-[transform,background-color] duration-300 ease-m3 hover:-translate-y-0.5 sm:p-5 dark:bg-surface-container"
              >
                <CardPreviewMedia preview={project.preview} locale={locale} href={liveUrl} />

                <div className="mt-4 flex items-start justify-between gap-3 px-1">
                  <div className="flex min-w-0 items-center gap-3">
                    <ProjectIcon project={project} sizeClass="size-11 rounded-[14px]" />
                    <div className="min-w-0">
                      <h3 className="truncate text-lg leading-snug font-semibold tracking-tight text-on-surface sm:text-xl">
                        {copy.name}
                      </h3>
                      <p className="truncate font-mono text-xs text-on-surface-variant">
                        {project.repoName}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary-container px-2.5 py-1 text-[11px] font-semibold text-on-secondary-container">
                    {project.license}
                  </span>
                </div>

                <p className="mt-3.5 px-1 text-sm font-medium leading-6 text-primary">
                  {copy.tagline}
                </p>

                <p className="mt-1.5 flex-1 px-1 text-sm leading-6 text-on-surface-variant">
                  {copy.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 px-1">
                  {project.techStack.slice(0, 5).map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-surface-container px-2.5 py-1 text-[11px] font-medium text-on-surface-variant dark:bg-surface-container-high"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-outline-variant/35 px-1 pt-4">
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m3-state-layer inline-flex h-9 items-center gap-1.5 rounded-full bg-primary-container px-4 text-xs font-semibold text-on-primary-container"
                  >
                    {liveLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m3-state-layer inline-flex h-9 items-center gap-1.5 rounded-full border border-outline-variant/70 bg-transparent px-3.5 text-xs font-semibold text-on-surface transition-colors hover:bg-surface-container"
                  >
                    <GitHubIcon className="size-3.5" />
                    GitHub
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ProjectShowcaseList() {
  const { locale } = useLocale()
  const isEn = locale === 'en'

  return (
    <section className="space-y-6">
      {PROJECTS.map((project) => {
        const copy = isEn ? project.en : project.zh
        const liveUrl = isEn ? project.homepageUrl.en : project.homepageUrl.zh
        const liveLabel = isEn ? project.homepageLabel.en : project.homepageLabel.zh

        return (
          <article
            key={project.id}
            className="rounded-[32px] bg-surface-container-lowest p-6 sm:rounded-[40px] sm:p-9 dark:bg-surface-container-low"
          >
            {/* M3 Card Header */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                <ProjectIcon project={project} sizeClass="size-14 rounded-[18px] sm:size-16 sm:rounded-[20px]" />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-on-surface sm:text-3xl">
                      {copy.name}
                    </h2>
                    <span className="rounded-full bg-primary-container px-3 py-0.5 text-xs font-semibold text-on-primary-container">
                      {copy.status}
                    </span>
                    <span className="rounded-full bg-secondary-container px-2.5 py-0.5 text-xs font-semibold text-on-secondary-container">
                      {project.license}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-on-surface-variant">
                    {project.repoName}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m3-state-layer inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-semibold text-on-primary sm:text-sm"
                >
                  {liveLabel}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m3-state-layer inline-flex h-10 items-center gap-1.5 rounded-full bg-surface-container px-4 text-xs font-semibold text-on-surface transition-colors hover:bg-surface-container-high sm:text-sm dark:bg-surface-container-high"
                >
                  <GitHubIcon className="size-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Tagline & Summary */}
            <div className="mt-6 space-y-2.5">
              <p className="text-base font-semibold leading-7 text-primary sm:text-lg">
                {copy.tagline}
              </p>
              <p className="max-w-3xl text-[0.95rem] leading-7 text-on-surface-variant">
                {copy.summary}
              </p>
            </div>

            {/* M3 Adaptive Media Preview */}
            <ShowcasePreviewMedia preview={project.preview} locale={locale} liveUrl={liveUrl} />

            {/* M3 Tonal Highlight Sub-cards */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {copy.highlights.map((item) => {
                const Icon = highlightIconMap[item.icon]
                return (
                  <div
                    key={item.title}
                    className="rounded-[22px] bg-surface-container-low p-4 sm:p-5 dark:bg-surface-container"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-container text-on-primary-container">
                        <Icon className="size-4" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-semibold text-on-surface sm:text-[0.95rem]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-6 text-on-surface-variant">
                      {item.body}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Platforms & Tech Stack Assist Chips */}
            <div className="mt-6 flex flex-col gap-3 border-t border-outline-variant/35 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {copy.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-full bg-tertiary-container/75 px-3 py-1 text-xs font-medium text-on-tertiary-container"
                  >
                    {platform}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-surface-container px-2.5 py-1 text-xs font-medium text-on-surface-variant dark:bg-surface-container-high"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
