'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { KeyboardEvent } from 'react'

export interface LightboxSlide {
  src: string
  alt: string
  caption: string
}

export function GalleryLightbox({
  slides,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  isEn,
}: {
  slides: LightboxSlide[]
  activeIndex: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  isEn: boolean
}) {
  const active = activeIndex !== null ? slides[activeIndex] ?? null : null
  const open = active !== null

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (slides.length <= 1) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      onNext()
    }
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={handleKeyDown}
          className="fixed inset-0 z-50 m-auto flex max-h-[92dvh] w-[min(94vw,56rem)] flex-col items-center justify-center gap-4 p-2 outline-none sm:p-4"
        >
          {active && activeIndex !== null && (
            <>
              <Dialog.Title className="sr-only">{active.alt || active.caption}</Dialog.Title>

              <div className="flex w-full items-center justify-between gap-3 text-white">
                <div className="flex min-w-0 items-center gap-2.5" aria-live="polite" aria-atomic="true">
                  <span className="shrink-0 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md tabular-nums">
                    {activeIndex + 1} / {slides.length}
                  </span>
                  <span className="truncate text-sm font-medium text-white/90">
                    {active.caption}
                  </span>
                </div>

                <Dialog.Close
                  aria-label={isEn ? 'Close lightbox' : '关闭大图'}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-white"
                >
                  <X className="size-5" aria-hidden="true" />
                </Dialog.Close>
              </div>

              <div className="relative flex w-full flex-1 items-center justify-center">
                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label={isEn ? 'Previous photo' : '上一张'}
                    className="absolute left-0 z-10 grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-white sm:-left-2"
                  >
                    <ChevronLeft className="size-6" aria-hidden="true" />
                  </button>
                )}

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.src}
                  alt={active.alt}
                  className="max-h-[76dvh] max-w-full rounded-[24px] object-contain shadow-2xl"
                />

                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label={isEn ? 'Next photo' : '下一张'}
                    className="absolute right-0 z-10 grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-white sm:-right-2"
                  >
                    <ChevronRight className="size-6" aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
