import type { Metadata } from 'next'
import { getArticleSummaries } from '@/data/site'
import { buildPageMetadata } from '@/lib/metadata'
import { PostsContent } from '@/components/posts-content'

export const metadata: Metadata = buildPageMetadata({
  title: '文章 · Nora',
  description: 'Nora的文章合集，内含HRT攻略和科普文章。',
  path: '/posts',
})

export default function PostsPage() {
  return <PostsContent articles={getArticleSummaries()} />
}
