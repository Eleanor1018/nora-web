import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/metadata'
import { LycorisContent } from '@/components/lycoris-content'

export const metadata: Metadata = buildPageMetadata({
  title: '项目 · Nora',
  description: 'Nora 正在做的项目：夏水仙无障碍地图（Lycoris Maps）与 Human-Humanoid Tools（hhtools）。',
  path: '/lycoris',
})

export default function LycorisPage() {
  return <LycorisContent />
}
