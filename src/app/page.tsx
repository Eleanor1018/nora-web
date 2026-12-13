import type { Metadata } from 'next'
import { getSiteBundle } from '@/data/site'
import { buildPageMetadata } from '@/lib/metadata'
import { NoraWelcome } from '@/components/nora-welcome'

export const metadata: Metadata = buildPageMetadata({
  title: "Hi, I'm Nora",
  description: '软件工程师、全栈开发，喜欢做饭，爱听周深的歌。这里有我的项目、文章与生活照片。',
  path: '/',
})

export default function HomePage() {
  const data = getSiteBundle(3)

  return <NoraWelcome initialData={data} />
}
