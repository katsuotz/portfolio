import Image from 'next/image'
import Link from 'next/link'
import { editorialType } from '@/lib/editorial-typography'
import type { PhotographyPhoto } from '@/lib/photography'
import { cn } from '@/lib/utils'

type PhotoFigureProps = {
  photo: PhotographyPhoto
  href?: string
  priority?: boolean
  className?: string
}

export default function PhotoFigure({
  photo,
  href,
  priority = false,
  className,
}: PhotoFigureProps) {
  const image = (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      priority={priority}
      sizes="(min-width: 1280px) 50vw, (min-width: 768px) 58vw, 100vw"
      className="block h-auto w-full"
    />
  )

  return (
    <figure id={photo.id} className={cn('scroll-mt-24', className)}>
      {href ? (
        <Link
          href={href}
          aria-label={`View ${photo.caption} in the photography gallery`}
          className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)]"
        >
          {image}
        </Link>
      ) : (
        image
      )}
      <figcaption
        className={cn(
          editorialType.secondary,
          'mt-3 font-light text-[var(--home-muted)]'
        )}
      >
        {photo.caption}
      </figcaption>
    </figure>
  )
}
