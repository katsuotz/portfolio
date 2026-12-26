import Image from 'next/image'
import {
  ArrowRightIcon,
  ArrowSquareOutIcon,
  ArrowUpRightIcon,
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
  caseStudy?: {
    role: string
    contribution: string
    writeup?: { href: string; label: string }
  }
  url?: string
  highlight?: boolean
  logoClassName?: string
}

export default function ProjectItem({
  project,
  variant = 'registry',
  priority = false,
  imageFirst = false,
}: {
  project: ProjectType
  variant?: 'bento' | 'registry'
  priority?: boolean
  imageFirst?: boolean
}) {
  const { caseStudy } = project
  const overview = (
    <>
      <div className="mt-3 flex flex-col gap-1 font-[family-name:var(--font-home-mono)] text-xs text-[var(--home-muted)]">
        <p>
          {project.tag} · {project.year}
        </p>
        {caseStudy && <p>{caseStudy.role}</p>}
      </div>
      <p
        className={cn(
          'text-[var(--home-muted)]',
          variant === 'bento'
            ? [editorialType.body, 'mt-4 max-w-[38ch] md:mt-6']
            : [editorialType.card, 'mt-3 max-w-[60ch]']
        )}
      >
        {caseStudy?.contribution ?? project.description}
      </p>
      <DialogTrigger
        aria-label={`View details for ${project.name}`}
        className={cn(
          'mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium underline decoration-[var(--home-line)] underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)] md:mt-3',
          variant === 'registry' && 'self-start after:absolute after:inset-0'
        )}
      >
        View details <ArrowRightIcon aria-hidden="true" />
      </DialogTrigger>
    </>
  )
  const description = (
    <DialogDescription
      className={cn(
        editorialType.card,
        'max-w-[68ch] text-[var(--home-muted)]'
      )}
    >
      {project.description}
    </DialogDescription>
  )

  return (
    <Dialog>
      {variant === 'bento' ? (
        <article
          className={cn(
            'grid min-w-0 items-center gap-5 border-t border-[var(--home-line)] py-8 text-[var(--home-ink)] md:gap-8 md:py-12 lg:gap-14 lg:py-[4.5rem]',
            imageFirst
              ? 'md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'
              : 'md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'
          )}
        >
          <div
            className={cn(
              'min-w-0',
              imageFirst && 'md:col-start-2 md:row-start-1'
            )}
          >
            <h3 className="text-balance font-[family-name:var(--font-home-display)] text-[clamp(2.25rem,4.25vw,4.5rem)] leading-[1.05] font-medium tracking-[-0.04em]">
              {project.name}
            </h3>
            {overview}
          </div>
          <Image
            {...project.image}
            loading="lazy"
            sizes="(min-width: 1440px) 754px, (min-width: 1024px) calc(60vw - 110px), (min-width: 768px) calc(60vw - 58px), calc(100vw - 40px)"
            className={cn(
              'h-auto w-full',
              imageFirst && 'md:col-start-1 md:row-start-1'
            )}
          />
        </article>
      ) : (
        <article className="group/project relative flex min-w-0 flex-col self-start bg-[var(--home-canvas)] text-[var(--home-ink)]">
          <div className="overflow-hidden bg-[var(--home-surface)]">
            <Image
              loading={priority ? 'eager' : 'lazy'}
              {...project.image}
              className="h-auto w-full transition-transform duration-300 group-hover/project:scale-[1.015] group-focus-within/project:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none"
            />
          </div>
          <h2 className={cn(projectTitle, 'mt-5')}>{project.name}</h2>
          {overview}
        </article>
      )}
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
          {caseStudy && (
            <div className="grid gap-5 border-b border-[var(--home-line)] p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-8">
              {description}
              <div>
                <h3 className="text-lg font-medium">My contribution</h3>
                <p className="mt-1 font-[family-name:var(--font-home-mono)] text-xs text-[var(--home-muted)]">
                  {caseStudy.role}
                </p>
                <p className={cn(editorialType.card, 'mt-3 max-w-[68ch]')}>
                  {caseStudy.contribution}
                </p>
                {caseStudy.writeup && (
                  <Link
                    href={caseStudy.writeup.href}
                    className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {caseStudy.writeup.label}{' '}
                    <ArrowRightIcon aria-hidden="true" className="shrink-0" />
                  </Link>
                )}
              </div>
            </div>
          )}
          <a
            href={project.image.src}
            target="_blank"
            rel="noreferrer"
            className="group block cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2"
          >
            <Image
              {...project.image}
              sizes="calc(100vw - 16px)"
              className="h-auto w-full"
            />
            <span className="flex min-h-11 items-center justify-end gap-2 px-4 text-sm group-hover:underline sm:px-6">
              Open full image <ArrowUpRightIcon aria-hidden="true" />
            </span>
          </a>
          {(!caseStudy || project.url) && (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--home-line)] p-4 sm:p-6">
              {!caseStudy && description}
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
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
