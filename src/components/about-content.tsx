'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { SiteProfile, SocialLink } from '@/data/site'
import { assetPath } from '@/lib/asset-path'
import { SubpageShell } from '@/components/subpage-shell'
import { GitHubIcon, XIcon, YouTubeIcon } from '@/components/social-icons'
import { PhotoGallery } from '@/components/photo-gallery'
import { CookingGallery } from '@/components/cooking-gallery'
import { useLocale } from '@/components/locale-provider'

const iconMap = {
  x: XIcon,
  github: GitHubIcon,
  youtube: YouTubeIcon,
} as const

export function AboutContent({
  profile,
  socials,
}: {
  profile: SiteProfile
  socials: SocialLink[]
}) {
  const { locale } = useLocale()
  const isEn = locale === 'en'
  const aliciaLink = (
    <a
      href="https://aliciacervidae.github.io/my-homepage/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-baseline gap-0.5 font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
    >
      Alicia
      <ArrowUpRight className="inline size-3.5 translate-y-[1px]" aria-hidden="true" />
    </a>
  )

  return (
    <SubpageShell
      title="关于 Nora"
      titleEn="About Nora"
      subtitle={
        <>
          软件工程师、全栈开发，喜欢做饭，爱听周深的歌。有一个可爱的女朋友 {aliciaLink}。
        </>
      }
      subtitleEn={
        <>
          Software engineer, full-stack developer, loves cooking, and enjoys listening to Zhou Shen. Have a lovely girlfriend, {aliciaLink}.
        </>
      }
    >
      <section className="grid gap-4 md:grid-cols-[0.9fr_1.3fr]">
        <div className="flex flex-col items-center justify-center rounded-[32px] bg-surface-container-low p-8 text-center">
          <div className="relative size-44 overflow-hidden rounded-[36px] border-4 border-primary-container">
            <Image
              src={assetPath(profile.avatar_url || '/avatar.jpg')}
              alt={isEn ? "Nora's cat avatar" : 'Nora 的猫咪头像'}
              fill
              className="object-cover"
            />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-on-surface">{profile.name}</h2>
          <div className="mt-4 flex items-center gap-3">
            {socials.map((item) => {
              const Icon = iconMap[item.platform]
              if (!item.url) return null
              const labelText = `${item.label} ${item.handle}`.trim()
              return (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-platform={item.platform}
                  title={labelText}
                  aria-label={isEn ? `Open ${labelText} in a new tab` : `在新标签页打开 ${labelText}`}
                  className="m3-social-icon m3-state-layer grid size-11 place-items-center"
                >
                  <Icon className="size-5" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-4 rounded-[32px] bg-surface-container-low p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-on-surface">
            {isEn ? 'Welcome to my homepage' : '欢迎来到我的主页'}
          </h2>
          {isEn ? (
            <div className="space-y-3 text-[0.975rem] leading-8 text-on-surface-variant">
              <p>To everyone reading this — wishing you good health and happiness every day!</p>
              <p>
                I&apos;m Nora, a girl who loves listening to Zhou Shen, watching Cardcaptor Sakura, and playing Arknights, Stardew Valley, and Age of Empires II. Always happy to go to a concert or play games together!
              </p>
              <p>
                I&apos;m currently donating supplies to children in need — if you&apos;d like to join, please reach out at{' '}
                <a
                  href="mailto:eleanor_1018@outlook.com"
                  className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  eleanor_1018@outlook.com
                </a>
                .
              </p>
              <p className="font-medium text-primary">
                May flowers bloom and wash away every worry — wishing you peace and joy.
              </p>
            </div>
          ) : (
            <div className="space-y-3 text-[0.975rem] leading-8 text-on-surface-variant">
              <p>看到这里的朋友祝你身体健康，每天都开心！</p>
              <p>
                这里是Nora，是一个喜欢听周深的歌，看百变小樱，玩明日方舟/星露谷/帝国时代2的女孩。欢迎一起来看演唱会/玩游戏！
              </p>
              <p>
                我正在给贫困的孩子捐献物资，如果你也愿意加入，请你联系
                <a
                  href="mailto:eleanor_1018@outlook.com"
                  className="ml-1 font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  eleanor_1018@outlook.com
                </a>
              </p>
              <p className="font-medium text-primary">花开忘忧，愿你平安喜乐～</p>
            </div>
          )}
        </div>
      </section>

      <PhotoGallery />

      <CookingGallery />
    </SubpageShell>
  )
}
