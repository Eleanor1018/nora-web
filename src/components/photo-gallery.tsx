'use client'

import Image from 'next/image'
import { useCallback, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { Camera } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { GalleryLightbox } from '@/components/gallery-lightbox'
import { assetPath } from '@/lib/asset-path'
import { cn } from '@/lib/utils'

type Category = 'all' | 'nora' | 'lulu' | 'cat'
type PhotoTag = Exclude<Category, 'all'>

interface GalleryPhoto {
  id: string
  src: string
  categories: readonly PhotoTag[]
  objectPosition: string
  wide?: boolean
  landscape?: boolean
  zh: { alt: string; caption: string }
  en: { alt: string; caption: string }
}

const photos: GalleryPhoto[] = [
  {
    id: 'nora-sunset',
    src: '/gallery/nora-sunset.jpg',
    categories: ['nora'],
    objectPosition: 'object-[50%_20%]',
    zh: { alt: '日落光线里的 Nora', caption: '落日余晖' },
    en: { alt: 'Nora in golden hour sunlight', caption: 'Golden hour' },
  },
  {
    id: 'nora-seaside',
    src: '/gallery/nora-seaside.jpg',
    categories: ['nora'],
    objectPosition: 'object-[50%_28%]',
    zh: { alt: '海边大桥前的 Nora', caption: '海风与跨海大桥' },
    en: { alt: 'Nora by the seaside bridge', caption: 'By the sea' },
  },
  {
    id: 'nora-kuromi',
    src: '/gallery/nora-kuromi.jpg',
    categories: ['nora'],
    objectPosition: 'object-[50%_22%]',
    zh: { alt: '穿着波点连衣裙的 Nora', caption: '打卡留念' },
    en: { alt: 'Nora in a polka-dot dress', caption: 'Fun day out' },
  },
  {
    id: 'nora-hoodie',
    src: '/gallery/nora-hoodie.jpg',
    categories: ['nora'],
    objectPosition: 'object-[50%_24%]',
    zh: { alt: '穿黑色卫衣的 Nora', caption: '日常随拍' },
    en: { alt: 'Nora in a black hoodie', caption: 'Everyday snap' },
  },
  {
    id: 'nora-lulu-cafe',
    src: '/gallery/nora-lulu-cafe.jpg',
    categories: ['lulu'],
    objectPosition: 'object-[50%_25%]',
    wide: true,
    landscape: true,
    zh: { alt: 'Nora 和鹿鹿在咖啡馆的合影', caption: '和鹿鹿在咖啡馆' },
    en: { alt: 'Nora and Alicia together at a café', caption: 'At a café with Alicia' },
  },
  {
    id: 'nora-lulu-home',
    src: '/gallery/nora-lulu-home.jpg',
    categories: ['lulu'],
    objectPosition: 'object-[50%_25%]',
    wide: true,
    landscape: true,
    zh: { alt: 'Nora 和鹿鹿的居家合影', caption: '和鹿鹿的日常合影' },
    en: { alt: 'Nora and Alicia taking a cozy selfie', caption: 'Cozy selfie with Alicia' },
  },
  {
    id: 'lulu-cat',
    src: '/gallery/lulu-cat.jpg',
    categories: ['lulu', 'cat'],
    objectPosition: 'object-[50%_38%]',
    zh: { alt: '鹿鹿在沙发上撸猫', caption: '鹿鹿和小猫' },
    en: { alt: 'Alicia petting Tabby on the couch', caption: 'Alicia & Tabby' },
  },
  {
    id: 'nora-cat-hug',
    src: '/gallery/nora-cat-hug.jpg',
    categories: ['cat'],
    objectPosition: 'object-[50%_35%]',
    zh: { alt: '被举高高的狸花白猫', caption: '被迫营业举高高' },
    en: { alt: 'Tabby held up for a photo', caption: 'Tabby held up for a photo' },
  },
  {
    id: 'cat-sleepy',
    src: '/gallery/cat-sleepy.jpg',
    categories: ['cat'],
    objectPosition: 'object-center',
    landscape: true,
    zh: { alt: '眯着眼睛飞机耳的狸花白猫', caption: '一脸困倦的飞机耳' },
    en: { alt: 'Sleepy Tabby with airplane ears', caption: 'Sleepy Tabby with airplane ears' },
  },
  {
    id: 'cat-portrait',
    src: '/gallery/cat-portrait.jpg',
    categories: ['cat'],
    objectPosition: 'object-[55%_40%]',
    landscape: true,
    zh: { alt: '窝在毯子上的狸花白猫侧颜', caption: '窝在毯子上的小猫' },
    en: { alt: 'Tabby resting on a blanket', caption: 'Cozy Tabby nap' },
  },
]

const spring = { type: 'spring', stiffness: 320, damping: 28, mass: 0.85 } as const

export function PhotoGallery() {
  const { locale } = useLocale()
  const isEn = locale === 'en'
  const [filter, setFilter] = useState<Category>('all')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const visiblePhotos =
    filter === 'all' ? photos : photos.filter((p) => p.categories.includes(filter))

  const close = useCallback(() => setActiveIndex(null), [])
  const prev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + visiblePhotos.length) % visiblePhotos.length))
  }, [visiblePhotos.length])
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % visiblePhotos.length))
  }, [visiblePhotos.length])

  const countByTag = (tag: PhotoTag) => photos.filter((p) => p.categories.includes(tag)).length

  const filters: Array<{ key: Category; label: string }> = [
    { key: 'all', label: isEn ? `All (${photos.length})` : `全部 (${photos.length})` },
    { key: 'nora', label: `Nora (${countByTag('nora')})` },
    { key: 'lulu', label: isEn ? `With Alicia (${countByTag('lulu')})` : `和鹿鹿 (${countByTag('lulu')})` },
    { key: 'cat', label: isEn ? `Tabby (${countByTag('cat')})` : `猫猫 (${countByTag('cat')})` },
  ]

  const slides = visiblePhotos.map((photo) => {
    const copy = isEn ? photo.en : photo.zh
    return { src: assetPath(photo.src), alt: copy.alt, caption: copy.caption }
  })

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <section aria-labelledby="gallery-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-2xl bg-primary-container text-on-primary-container">
              <Camera className="size-4" aria-hidden="true" />
            </span>
            <h2 id="gallery-heading" className="text-xl font-semibold tracking-tight text-on-surface sm:text-2xl">
              {isEn ? 'Me, Alicia & Tabby' : '我、鹿鹿和猫猫'}
            </h2>
          </div>

          <div
            role="group"
            aria-label={isEn ? 'Filter photos' : '筛选照片'}
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-surface-container p-1 dark:bg-surface-container-high"
          >
            {filters.map((item) => {
              const selected = filter === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveIndex(null)
                    setFilter(item.key)
                  }}
                  className={cn(
                    'm3-state-layer inline-flex h-8 items-center rounded-full px-3 text-xs font-semibold transition-colors sm:px-3.5',
                    selected
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface',
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          className={cn(
            'grid gap-3 sm:gap-4',
            filter === 'lulu' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4',
          )}
        >
          {visiblePhotos.map((photo, index) => {
            const copy = isEn ? photo.en : photo.zh
            const spanWide = Boolean(photo.wide && filter === 'all')
            const isCatRow = filter === 'all' && photo.categories.includes('cat')
            return (
              <motion.button
                key={photo.id}
                type="button"
                layout
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={spring}
                onClick={() => setActiveIndex(index)}
                aria-label={isEn ? `View photo: ${copy.caption}` : `查看大图：${copy.caption}`}
                className={cn(
                  'group relative overflow-hidden rounded-[24px] bg-surface-container-low text-left focus-visible:outline-primary sm:rounded-[28px]',
                  filter === 'lulu'
                    ? 'aspect-[4/3]'
                    : spanWide
                      ? 'col-span-2 aspect-[16/10] lg:aspect-auto lg:h-72'
                      : photo.landscape
                        ? 'aspect-[4/3] lg:aspect-auto lg:h-72'
                        : isCatRow || filter === 'cat'
                          ? 'aspect-[3/4] lg:aspect-auto lg:h-72'
                          : 'aspect-[3/4]',
                )}
              >
                <Image
                  src={assetPath(photo.src)}
                  alt={copy.alt}
                  fill
                  loading="lazy"
                  sizes={
                    filter === 'lulu'
                      ? '(max-width: 640px) 100vw, 380px'
                      : spanWide
                        ? '(max-width: 1024px) 100vw, 560px'
                        : '(max-width: 1024px) 50vw, 280px'
                  }
                  className={cn(
                    'object-cover transition-transform duration-500 ease-m3 group-hover:scale-105',
                    photo.objectPosition,
                  )}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent px-4 pt-10 pb-3.5 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <span className="inline-flex items-center rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#1D1B20] backdrop-blur-md dark:bg-[#1D1B20]/85 dark:text-[#E6E0E9]">
                    {copy.caption}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>

        <GalleryLightbox
          slides={slides}
          activeIndex={activeIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
          isEn={isEn}
        />
      </section>
    </MotionConfig>
  )
}
