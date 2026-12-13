'use client'

import Image from 'next/image'
import { useCallback, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { UtensilsCrossed } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { GalleryLightbox } from '@/components/gallery-lightbox'
import { assetPath } from '@/lib/asset-path'

interface CookingPhoto {
  id: string
  src: string
  zh: { alt: string; caption: string }
  en: { alt: string; caption: string }
}

const dishes: CookingPhoto[] = [
  {
    id: 'seafood-feast',
    src: '/cooking/seafood-feast.jpg',
    zh: {
      alt: '蒜蓉鲍鱼、油焖大虾、葱烧海参与家常硬菜一桌',
      caption: '蒜蓉鲍鱼与油焖大虾家宴',
    },
    en: {
      alt: 'Family feast with garlic abalone, braised prawns, and home-cooked dishes',
      caption: 'Garlic abalone & braised prawns feast',
    },
  },
  {
    id: 'family-banquet',
    src: '/cooking/family-banquet.jpg',
    zh: {
      alt: '圆桌上摆满红烧鱼、鸡翅、鲜汤与时蔬的家常大餐',
      caption: '热热闹闹一桌家常菜',
    },
    en: {
      alt: 'Round table filled with braised fish, wings, soup, and stir-fried greens',
      caption: 'Full home-cooked family banquet',
    },
  },
  {
    id: 'cast-iron-stew',
    src: '/cooking/cast-iron-stew.jpg',
    zh: {
      alt: '红色铸铁锅番茄炖牛腩、红烧鱼、可乐鸡翅与蒜蓉小青菜',
      caption: '铸铁锅番茄牛腩与红烧鱼',
    },
    en: {
      alt: 'Cast-iron Dutch oven tomato beef stew, braised fish, chicken wings, and greens',
      caption: 'Dutch oven tomato beef stew & braised fish',
    },
  },
  {
    id: 'roses-dinner',
    src: '/cooking/roses-dinner.jpg',
    zh: {
      alt: '餐桌上插着鲜花，摆着可乐鸡翅、红烧排骨与番茄土豆牛腩汤',
      caption: '鲜花与红烧排骨鸡翅晚餐',
    },
    en: {
      alt: 'Dinner table with fresh roses, cola chicken wings, braised ribs, and beef soup',
      caption: 'Roses, braised ribs & cola wings dinner',
    },
  },
  {
    id: 'home-dinner',
    src: '/cooking/home-dinner.jpg',
    zh: {
      alt: '菠菜粉丝拌花生、红烧土豆烧肉、青椒肉块与芝士蛋糕',
      caption: '家常小炒与餐后芝士蛋糕',
    },
    en: {
      alt: 'Spinach glass noodles with peanuts, braised pork with potatoes, and cheesecake',
      caption: 'Home-style stir-fries & cheesecake',
    },
  },
  {
    id: 'handmade-baozi',
    src: '/cooking/handmade-baozi.jpg',
    zh: {
      alt: '盘中刚出锅的白白胖胖手工褶子大包子',
      caption: '刚出锅的手工大包子',
    },
    en: {
      alt: 'Plate of freshly steamed handmade pleated baozi',
      caption: 'Freshly steamed handmade baozi',
    },
  },
]

const spring = { type: 'spring', stiffness: 320, damping: 28, mass: 0.85 } as const

export function CookingGallery() {
  const { locale } = useLocale()
  const isEn = locale === 'en'
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const close = useCallback(() => setActiveIndex(null), [])
  const prev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + dishes.length) % dishes.length))
  }, [])
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % dishes.length))
  }, [])

  const slides = dishes.map((photo) => {
    const copy = isEn ? photo.en : photo.zh
    return { src: assetPath(photo.src), alt: copy.alt, caption: copy.caption }
  })

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <section aria-labelledby="cooking-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-2xl bg-tertiary-container text-on-tertiary-container">
              <UtensilsCrossed className="size-4" aria-hidden="true" />
            </span>
            <h2 id="cooking-heading" className="text-xl font-semibold tracking-tight text-on-surface sm:text-2xl">
              {isEn ? 'My Cooking' : '我做的饭'}
            </h2>
          </div>

          <span className="rounded-full bg-surface-container px-3.5 py-1.5 text-xs font-semibold text-on-surface-variant dark:bg-surface-container-high">
            {isEn ? `${dishes.length} photos` : `${dishes.length} 道 / 桌`}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {dishes.map((photo, index) => {
            const copy = isEn ? photo.en : photo.zh
            return (
              <motion.button
                key={photo.id}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={spring}
                onClick={() => setActiveIndex(index)}
                aria-label={isEn ? `View photo: ${copy.caption}` : `查看大图：${copy.caption}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-[24px] bg-surface-container-low text-left focus-visible:outline-primary sm:rounded-[28px]"
              >
                <Image
                  src={assetPath(photo.src)}
                  alt={copy.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className="object-cover object-center transition-transform duration-500 ease-m3 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent px-4 pt-10 pb-3.5 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <span className="inline-flex items-center rounded-full bg-white/88 px-3 py-1 text-xs font-semibold text-[#1D1B20] backdrop-blur-md dark:bg-[#1D1B20]/85 dark:text-[#E6E0E9]">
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
