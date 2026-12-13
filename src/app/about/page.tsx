import type { Metadata } from 'next'
import { getSiteProfile, getSocialLinks } from '@/data/site'
import { buildPageMetadata } from '@/lib/metadata'
import { AboutContent } from '@/components/about-content'

export const metadata: Metadata = buildPageMetadata({
  title: '关于 Nora · Nora',
  description: '软件工程师、全栈开发，喜欢做饭，爱听周深的歌。欢迎来到我的主页，也看看我和鹿鹿、猫猫以及我做的饭。',
  path: '/about',
})

export default function AboutPage() {
  return <AboutContent profile={getSiteProfile()} socials={getSocialLinks()} />
}
