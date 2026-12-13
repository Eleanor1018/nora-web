'use client'

import { SubpageShell } from '@/components/subpage-shell'
import { ProjectShowcaseList } from '@/components/project-cards'

export function LycorisContent() {
  return (
    <SubpageShell
      title="项目"
      titleEn="Projects"
      subtitle="Nora正在做的项目"
      subtitleEn="Things I'm building"
    >
      <ProjectShowcaseList />
    </SubpageShell>
  )
}
