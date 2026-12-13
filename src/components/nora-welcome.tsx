'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Clock3,
  Flower2,
  Heart,
  PawPrint,
  Sparkles,
  UserRound,
} from 'lucide-react'
import type { ArticleSummary, SiteBundle, SocialLink } from '@/data/site'
import { formatArticleDate, getArticleTagLabel } from '@/lib/articles'
import { assetPath } from '@/lib/asset-path'
import { GitHubIcon, XIcon, YouTubeIcon } from '@/components/social-icons'
import { FlowerMark, SiteNavbar } from '@/components/site-navbar'
import { OngoingProjectsSection } from '@/components/project-cards'
import { PhotoGallery } from '@/components/photo-gallery'
import { useLocale, type Locale } from '@/components/locale-provider'

type Platform = SocialLink['platform']

const spring = { type: 'spring', stiffness: 360, damping: 25, mass: 0.85 } as const
const gentleSpring = { type: 'spring', stiffness: 190, damping: 19, mass: 0.9 } as const
const platforms: Platform[] = ['x', 'github', 'youtube']

const socialDetails = {
  x: { name: 'X', icon: XIcon },
  github: { name: 'GitHub', icon: GitHubIcon },
  youtube: { name: 'YouTube', icon: YouTubeIcon },
} satisfies Record<Platform, { name: string; icon: typeof XIcon }>

function safeUrl(value: string): string | undefined {
  try {
    const url = new URL(value.trim())
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href
  } catch {
    return undefined
  }
  return undefined
}

function sortedSocials(socials: SocialLink[]) {
  return platforms
    .map((platform) => {
      const link = socials.find((item) => item.platform === platform)
      return {
        platform,
        handle: link?.handle ?? '',
        url: link?.url ?? '',
      }
    })
    .sort((a, b) => {
      const order = (platform: Platform) =>
        socials.find((item) => item.platform === platform)?.sort_order ?? Number.MAX_SAFE_INTEGER
      return order(a.platform) - order(b.platform)
    })
}

function avatarShape(squircle: boolean) {
  const points = Array.from({ length: 160 }, (_, i) => {
    const angle = (i / 160) * Math.PI * 2
    const x = Math.cos(angle)
    const y = Math.sin(angle)
    const radius = squircle
      ? 48 / Math.pow(Math.pow(Math.abs(x), 3.5) + Math.pow(Math.abs(y), 3.5), 1 / 3.5)
      : 46.9 + Math.cos(angle * 10) * 2.6
    return `${(50 + x * radius).toFixed(3)}% ${(50 + y * radius).toFixed(3)}%`
  })
  return `polygon(${points.join(', ')})`
}

const flowerShape = avatarShape(false)
const roundedShape = avatarShape(true)

function CatAvatar({ name, url, locale }: { name: string; url: string; locale: Locale }) {
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [failed, setFailed] = useState(false)
  const source = url.trim() || '/avatar.jpg'
  const revealed = hovered !== pinned
  const active = revealed && !reduced
  const clipPath = active ? roundedShape : flowerShape

  return (
    <motion.button
      type="button"
      aria-pressed={revealed}
      aria-label={
        locale === 'en'
          ? (revealed ? 'Showing Nora — click or move away to show Tabby' : 'Showing Tabby — hover or click to reveal Nora')
          : (revealed ? '当前显示 Nora 的照片，点击或移开切回猫猫' : '当前显示猫猫头像，悬停或点击查看 Nora')
      }
      className="relative mx-auto block aspect-square w-[min(62vw,17rem)] cursor-pointer select-none rounded-full border-0 bg-transparent p-0 focus-visible:outline-primary sm:w-[min(41vw,21rem)] lg:w-full lg:max-w-[22rem]"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          setHovered(false)
          setPinned(false)
        }
      }}
      onClick={() => setPinned((current) => !current)}
      animate={{ rotate: active ? 3 : -4, scale: active ? 1.045 : 1 }}
      transition={gentleSpring}
    >
      <motion.div
        initial={false}
        animate={{ clipPath }}
        transition={gentleSpring}
        className="m3-avatar-frame absolute inset-0"
      >
        <motion.div
          initial={false}
          animate={{ clipPath }}
          transition={gentleSpring}
          className="absolute inset-[5.5%] overflow-hidden bg-primary-container"
        >
          <motion.div
            className="absolute inset-0"
            animate={{ scale: active ? 1.06 : 1.035, rotate: active ? -3 : 4 }}
            transition={gentleSpring}
          >
            <Image
              src={assetPath(failed ? '/avatar.jpg' : source)}
              alt={locale === 'en' ? `${name || 'Nora'}'s cat Tabby` : `${name || 'Nora'} 的猫咪头像`}
              fill
              priority
              draggable={false}
              sizes="(max-width: 639px) 62vw, (max-width: 1023px) 41vw, 352px"
              className="object-cover object-center"
              onError={() => setFailed(true)}
            />
            <motion.div
              aria-hidden={!revealed}
              initial={false}
              animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 1.06 }}
              transition={{ duration: reduced ? 0.01 : 0.36, ease: [0.2, 0, 0, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={assetPath('/gallery/nora-sunset.jpg')}
                alt={locale === 'en' ? `${name || 'Nora'} in golden hour sunlight` : `落日余晖中的 ${name || 'Nora'}`}
                fill
                loading="lazy"
                draggable={false}
                sizes="(max-width: 639px) 62vw, (max-width: 1023px) 41vw, 352px"
                className="object-cover object-[50%_20%]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className={`absolute right-[2%] bottom-[5%] grid size-16 place-items-center rounded-[42%_58%_48%_52%] border-[5px] border-surface-container-lowest transition-colors duration-300 sm:size-20 ${
          revealed
            ? 'bg-primary-container text-on-primary-container'
            : 'bg-tertiary-container text-on-tertiary-container'
        }`}
        animate={{ rotate: active ? -12 : 13, y: active ? -6 : 0 }}
        transition={spring}
      >
        <AnimatePresence mode="wait" initial={false}>
          {revealed ? (
            <motion.span
              key="flower"
              initial={reduced ? false : { opacity: 0, scale: 0.65, rotate: -25 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.65, rotate: 25 }}
              transition={{ duration: 0.22 }}
            >
              <Flower2 className="size-7 sm:size-9" strokeWidth={1.8} />
            </motion.span>
          ) : (
            <motion.span
              key="paw"
              initial={reduced ? false : { opacity: 0, scale: 0.65, rotate: 25 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.65, rotate: -25 }}
              transition={{ duration: 0.22 }}
            >
              <PawPrint className="size-7 fill-current sm:size-9" strokeWidth={1.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <Sparkles aria-hidden="true" className="absolute -top-1 left-[5%] size-8 rotate-12 fill-primary-container text-primary sm:size-10" strokeWidth={1.6} />
      <Heart aria-hidden="true" className="absolute top-[14%] -right-1 size-5 rotate-12 fill-tertiary-container text-tertiary sm:size-7" strokeWidth={1.7} />
    </motion.button>
  )
}

function SectionHeading({ title, english, id, locale }: { title: string; english: string; id: string; locale: Locale }) {
  return (
    <h2 id={id} className="text-xl font-semibold tracking-tight text-on-surface sm:text-2xl">
      {locale === 'en' ? english : title}
    </h2>
  )
}

function HeroSocialIcons({ socials, locale }: { socials: SocialLink[]; locale: Locale }) {
  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start sm:mt-8">
      {sortedSocials(socials).map((link) => {
        const details = socialDetails[link.platform]
        const Icon = details.icon
        const href = safeUrl(link.url)
        if (!href) return null
        const handle = link.handle.trim()
        const displayHandle = handle && !handle.startsWith('@') ? `@${handle}` : handle
        const title = displayHandle ? `${details.name} (${displayHandle})` : details.name

        return (
          <motion.a
            key={link.platform}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={title}
            aria-label={locale === 'en' ? `Open ${title} in a new tab` : `在新标签页打开 ${title}`}
            data-platform={link.platform}
            className="m3-social-icon m3-state-layer grid size-12 place-items-center sm:size-[52px]"
            whileHover={{ y: -3, scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={spring}
          >
            <Icon className="size-5 sm:size-[22px]" />
          </motion.a>
        )
      })}
    </div>
  )
}

const featureCards = [
  {
    key: 'about',
    tone: 'about',
    href: '/about',
    zh: {
      title: '关于 Nora',
      subtitle: '自我介绍与日常',
      description: '认识一下我、喜欢的事物与日常，还有这只很会睡觉的小猫。',
    },
    en: {
      title: 'About Nora',
      subtitle: 'Who I am',
      description: 'Get to know me, things I love, daily life, and my sleepy cat Tabby.',
    },
    icon: UserRound,
  },
  {
    key: 'lycoris',
    tone: 'lycoris',
    href: '/lycoris',
    zh: {
      title: '项目',
      subtitle: 'Nora正在做的项目',
      description: '夏水仙无障碍地图，hhtools retarget',
    },
    en: {
      title: 'Projects',
      subtitle: "Things I'm building",
      description: 'Lycoris Accessibility Map, hhtools retarget',
    },
    icon: Flower2,
  },
  {
    key: 'posts',
    tone: 'posts',
    href: '/posts',
    zh: {
      title: '文章',
      subtitle: '随笔与笔记',
      description: 'Nora的文章合集，内含HRT攻略和科普文章',
    },
    en: {
      title: 'Articles',
      subtitle: 'Writing & Notes',
      description: "Nora's collection of articles, including HRT guides and science explainers.",
    },
    icon: BookOpenText,
  },
] as const

function FeatureCards({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="explore-heading" className="space-y-4">
      <div className="px-2">
        <SectionHeading id="explore-heading" title="探索更多" english="Explore" locale={locale} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {featureCards.map((item) => {
          const Icon = item.icon
          const copy = locale === 'en' ? item.en : item.zh
          return (
            <motion.div
              key={item.key}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.975 }}
              transition={spring}
              className="min-w-0"
            >
              <Link
                href={item.href}
                data-tone={item.tone}
                className="m3-feature-card m3-state-layer group flex h-full min-w-0 flex-col p-5 text-left sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-[18px] bg-white/60 transition-[border-radius,transform] duration-300 ease-m3 group-hover:rotate-[-5deg] group-hover:rounded-[24px] dark:bg-white/10">
                    <Icon className="size-6" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <span className="grid size-10 place-items-center rounded-full transition-colors group-hover:bg-white/45 dark:group-hover:bg-white/10">
                    <ArrowUpRight aria-hidden="true" className="size-6 transition-transform duration-300 ease-spring group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
                <div className="mt-5 flex-1 sm:mt-7">
                  <h3 className="font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.04em]">{copy.title}</h3>
                  <p className="m3-wrap mt-1.5 text-sm font-semibold">{copy.subtitle}</p>
                  <p className="m3-wrap mt-2 text-sm leading-6 opacity-80">{copy.description}</p>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function RecentArticles({ articles, locale }: { articles: ArticleSummary[]; locale: Locale }) {
  const isEn = locale === 'en'

  return (
    <section aria-labelledby="recent-articles-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-3 px-2">
        <SectionHeading id="recent-articles-heading" title="近期文章" english="Recent Articles" locale={locale} />
        <Link
          href="/posts"
          className="m3-state-layer inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-surface-container px-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary-container hover:text-on-primary-container"
        >
          {isEn ? 'View all' : '查看全部'}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="rounded-[30px] bg-surface-container-low p-3 sm:rounded-[36px] sm:p-5">
        {articles.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-3 sm:gap-4">
            {articles.map((article) => {
              const displayTag = getArticleTagLabel(article.tag, locale)
              const displayTitle = isEn ? article.title_en : article.title
              const displaySummary = isEn ? article.summary_en : article.summary
              const displayMinutes = isEn ? article.readingMinutes_en : article.readingMinutes
              const contentLang = isEn ? 'en' : 'zh-CN'
              return (
                <Link
                  key={article.id}
                  href={`/posts/${article.slug}`}
                  className="m3-state-layer group flex h-full min-w-0 flex-col rounded-[24px] bg-surface-container-lowest p-5 transition-[transform,background-color] duration-300 ease-m3 hover:-translate-y-0.5 hover:bg-surface-bright sm:p-6 dark:bg-surface-container dark:hover:bg-surface-container-high"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-semibold text-on-primary-container">
                      {displayTag}
                    </span>
                    <time dateTime={article.created_at} className="text-on-surface-variant tabular-nums">
                      {formatArticleDate(article.created_at, locale)}
                    </time>
                  </div>

                  <h3 lang={contentLang} className="mt-3.5 line-clamp-2 text-[1.0625rem] leading-snug font-semibold tracking-tight text-on-surface transition-colors group-hover:text-primary">
                    {displayTitle}
                  </h3>

                  {displaySummary && (
                    <p lang={contentLang} className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-on-surface-variant">
                      {displaySummary}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between gap-2 pt-2 text-xs">
                    <span className="inline-flex items-center gap-1 text-on-surface-variant">
                      <Clock3 className="size-3.5" aria-hidden="true" />
                      {isEn ? `${displayMinutes} min read` : `约 ${displayMinutes} 分钟`}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      {isEn ? 'Read' : '阅读全文'}
                      <ArrowRight className="size-3.5 transition-transform duration-300 ease-m3 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 px-4 py-8 text-center text-sm text-on-surface-variant">
            <Sparkles aria-hidden="true" className="size-6 text-primary" />
            <p>{isEn ? 'No articles published yet.' : '暂时还没有文章。'}</p>
          </div>
        )}
      </div>
    </section>
  )
}

export function NoraWelcome({ initialData }: { initialData: SiteBundle }) {
  const { locale } = useLocale()
  const { profile, socials, articles } = initialData

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <div className="mx-auto min-h-dvh w-full max-w-[1160px] px-4 sm:px-7 lg:px-10">
        <a href="#main-content" className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-on-primary focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          {locale === 'en' ? 'Skip to main content' : '跳到主要内容'}
        </a>

        <SiteNavbar />

        <main id="main-content" tabIndex={-1} className="space-y-9 pt-6 sm:space-y-12 sm:pt-10">
          <section id="home" aria-labelledby="welcome-heading" className="relative scroll-mt-28 overflow-hidden rounded-[32px] bg-surface-container-lowest px-5 py-8 sm:rounded-[44px] sm:px-9 sm:py-12 lg:px-14 lg:py-16 dark:bg-surface-container-low">
            <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-6 lg:gap-10">
              <div className="order-2 min-w-0 text-center md:order-1 md:text-left">
                <h1 id="welcome-heading" lang="en" className="m3-display text-on-surface">
                  Hi, I&apos;m <span className="m3-highlight">Nora</span>
                </h1>
                <p className="m3-wrap mx-auto mt-5 max-w-[32rem] text-[1.025rem] leading-[1.95] text-on-surface-variant md:mx-0 lg:text-lg">
                  {locale === 'en' ? (
                    <>
                      Software engineer, full-stack developer, loves cooking, and enjoys listening to Zhou Shen. Have a lovely girlfriend,{' '}
                      <a
                        href="https://aliciacervidae.github.io/my-homepage/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-0.5 font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        Alicia
                        <ArrowUpRight className="inline size-3.5 translate-y-[1px]" aria-hidden="true" />
                      </a>
                      .
                    </>
                  ) : (
                    <>
                      软件工程师、全栈开发，喜欢做饭，爱听周深的歌。有一个可爱的女朋友{' '}
                      <a
                        href="https://aliciacervidae.github.io/my-homepage/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-0.5 font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        Alicia
                        <ArrowUpRight className="inline size-3.5 translate-y-[1px]" aria-hidden="true" />
                      </a>
                      。
                    </>
                  )}
                </p>
                <HeroSocialIcons socials={socials} locale={locale} />
              </div>
              <div className="order-1 flex min-w-0 items-center justify-center px-3 md:order-2 md:px-0">
                <CatAvatar name={profile.name} url={profile.avatar_url} locale={locale} />
              </div>
            </div>
          </section>

          <FeatureCards locale={locale} />

          <OngoingProjectsSection locale={locale} />

          <RecentArticles articles={articles} locale={locale} />

          <PhotoGallery />
        </main>

        <footer className="m3-mobile-footer-clear flex items-center justify-center gap-2 pt-10 text-center text-sm text-on-surface-variant sm:pt-14">
          <FlowerMark className="size-4 text-primary" />
          <span>{locale === 'en' ? '© 2026 Nora' : '© 2026 Nora 的个人空间'}</span>
        </footer>
      </div>
    </MotionConfig>
  )
}
