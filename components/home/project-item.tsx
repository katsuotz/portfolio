import Image from 'next/image'
import {
  ArrowSquareOutIcon,
  ArrowUpRightIcon,
  MagnifyingGlassPlusIcon,
} from '@phosphor-icons/react/dist/ssr'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'
import { editorialFontVariables } from '@/lib/editorial-fonts'

const projectTitle =
  'min-w-0 text-[clamp(1.5rem,2.3vw,2rem)] leading-tight font-medium tracking-[-0.03em] [overflow-wrap:anywhere]'

export interface ProjectType {
  logo: string
  name: string
  year: string
  tag: string
  description: string
  image: { alt: string; src: string; width: number; height: number }
  url?: string
  highlight?: boolean
  logoClassName?: string
}

export default function ProjectItem({
  project,
  variant = 'registry',
  priority = false,
}: {
  project: ProjectType
  variant?: 'bento' | 'registry'
  priority?: boolean
}) {
  const Heading = variant === 'bento' ? 'h3' : 'h2'

  return (
    <Dialog>
      <article className="group/project relative flex min-w-0 flex-col self-start bg-[var(--home-canvas)] text-[var(--home-ink)]">
        <div className="overflow-hidden bg-[var(--home-surface)]">
          <Image
            loading={priority ? 'eager' : 'lazy'}
            {...project.image}
            className="h-auto w-full transition-transform duration-300 group-hover/project:scale-[1.015] group-focus-within/project:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <Heading className={projectTitle}>{project.name}</Heading>
          <MagnifyingGlassPlusIcon
            aria-hidden="true"
            className="size-6 shrink-0 transition-transform group-hover/project:scale-110 motion-reduce:transition-none"
          />
        </div>
        <p className="mt-2 font-[family-name:var(--font-home-mono)] text-xs text-[var(--home-muted)]">
          {project.tag} · {project.year}
        </p>
        <p
          className={cn(
            editorialType.card,
            'mt-3 max-w-[60ch] text-[var(--home-muted)]'
          )}
        >
          {project.description}
        </p>
        <DialogTrigger
          aria-label={`View ${project.name} details`}
          className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--home-accent)]"
        />
      </article>
      <DialogContent
        style={{ width: project.image.width + 2 }}
        className={cn(
          editorialFontVariables,
          'home-bento-dialog min-w-0 border-[var(--home-line)] bg-[var(--home-surface-raised)] font-[family-name:var(--font-home-sans)] text-[var(--home-ink)] shadow-[0_28px_80px_var(--home-dialog-shadow)]',
          '[--home-line:var(--color-rule)] [--home-surface-raised:var(--color-paper-raised)] [--home-ink:var(--color-ink)] [--home-muted:var(--color-muted)] [--home-dialog-shadow:var(--color-shadow)]',
          'grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden p-0 max-w-[calc(100%-1rem)] sm:max-w-[calc(100%-1rem)]'
        )}
      >
        <DialogHeader className="border-b border-[var(--home-line)] py-4 pr-16 pl-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pr-20 sm:pl-6">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src={project.logo}
              alt=""
              width={40}
              height={40}
              className={cn(
                'size-10 shrink-0 bg-white object-contain p-1',
                project.logoClassName
              )}
            />
            <DialogTitle className={projectTitle}>{project.name}</DialogTitle>
          </div>
          <p className="flex flex-wrap gap-x-4 font-[family-name:var(--font-home-mono)] text-sm text-[var(--home-muted)] sm:shrink-0">
            <span>{project.tag}</span>
            <span>{project.year}</span>
          </p>
        </DialogHeader>
        <div className="min-h-0 overflow-y-auto overscroll-contain">
          <a
            href={project.image.src}
            target="_blank"
            rel="noreferrer"
            className="group block cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2"
          >
            <Image {...project.image} className="h-auto w-full" />
            <span className="flex min-h-11 items-center justify-end gap-2 px-4 text-sm group-hover:underline sm:px-6">
              Open full image <ArrowUpRightIcon aria-hidden="true" />
            </span>
          </a>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--home-line)] p-4 sm:p-6">
            <DialogDescription
              className={cn(
                editorialType.card,
                'max-w-[68ch] text-[var(--home-muted)]'
              )}
            >
              {project.description}
            </DialogDescription>
            {project.url && (
              <Link
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 bg-[var(--color-accent)] px-5 text-sm font-medium text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
              >
                Visit project <ArrowSquareOutIcon aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
