import type { Metadata } from 'next'
import EditorialShell from '@/components/home/editorial-shell'
import PhotoFigure from '@/components/photography/photo-figure'
import { photographyPhotos } from '@/lib/photography'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Photography | Katsuotz',
  description:
    'A field collection of photographs from beyond the screen by Muhammad Irfan Fakhri.',
  alternates: {
    canonical: '/photography',
  },
  openGraph: {
    title: 'Photography | Katsuotz',
    description:
      'A field collection of photographs from beyond the screen by Muhammad Irfan Fakhri.',
    type: 'website',
    url: '/photography',
    images: ['/photography/orange-backpacks.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Photography | Katsuotz',
    description:
      'A field collection of photographs from beyond the screen by Muhammad Irfan Fakhri.',
    images: ['/photography/orange-backpacks.webp'],
  },
}

const galleryLayout = [
  'md:col-span-12',
  'md:col-span-6',
  'md:col-span-6',
  'md:col-span-4',
  'md:col-span-8 md:self-end',
  'md:col-span-4 md:col-start-9 md:row-start-4',
  'md:col-span-8 md:row-start-4',
  'md:col-span-12',
  'md:col-span-6',
  'md:col-span-6',
] as const

export default function PhotographyPage() {
  return (
    <EditorialShell route="photography" showBackToTop>
      <section
        className="mx-auto w-full max-w-[1440px] px-5 pt-12 pb-24 md:px-8 md:pt-20 md:pb-32 lg:px-16"
        aria-labelledby="photography-page-title"
      >
        <div className="mb-[clamp(2.5rem,5vw,4rem)] grid border-b border-[var(--home-line)] pb-8 gap-[clamp(1.5rem,4vw,3rem)]">
          <h1
            id="photography-page-title"
            className="max-w-none font-[family-name:var(--font-home-display)] text-[clamp(2.6rem,9.5vw,9rem)] leading-[1.08] font-medium tracking-[-0.04em] text-[var(--home-ink)] uppercase"
          >
            Photography
          </h1>
          <p
            className={cn(
              editorialType.body,
              'max-w-[45ch] font-light text-[var(--home-muted)] '
            )}
          >
            A slower visual archive: landscapes, people, and small moments
            collected along the way.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-[clamp(3rem,6vw,6rem)] md:grid-cols-12">
          {photographyPhotos.map((photo, index) => (
            <PhotoFigure
              key={photo.id}
              photo={photo}
              priority={index === 0}
              className={galleryLayout[index]}
            />
          ))}
        </div>
      </section>
    </EditorialShell>
  )
}
