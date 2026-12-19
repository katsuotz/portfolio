import Image from 'next/image'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'

export interface WorkExperiencePosition {
  title: string
  date: string
}

export interface WorkExperienceType {
  company: string
  description: string
  country: string
  status: 'contract' | 'freelance' | 'fulltime'
  position: WorkExperiencePosition[]
  logo: string
  flag: string
  logoClassName?: string
  headingClassName?: string
}

const statusLabels: Record<WorkExperienceType['status'], string> = {
  contract: 'Contract',
  freelance: 'Freelance',
  fulltime: 'Full-time',
}

export default function WorkExperienceItem({
  experience,
  variant,
}: {
  experience: WorkExperienceType
  variant: 'featured' | 'compact'
}) {
  if (variant === 'compact') {
    return (
      <details className="group border-b border-[var(--home-line)] last:border-b-0">
        <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-3 py-4 md:grid-cols-[1fr_1fr_auto] md:gap-x-8 [&::-webkit-details-marker]:hidden">
          <div className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden border border-[var(--home-line)] bg-white p-1">
              <Image
                loading="lazy"
                src={experience.logo}
                alt=""
                width={44}
                height={44}
                className={cn(
                  'block max-h-full max-w-full object-contain',
                  experience.logoClassName
                )}
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-medium xl:text-lg">
                {experience.company}
              </h3>
              <span
                className={cn(
                  editorialType.secondary,
                  'font-light text-[var(--home-muted)]'
                )}
              >
                {experience.country} · {statusLabels[experience.status]}
              </span>
            </div>
          </div>
          <div className="font-[family-name:var(--font-home-mono)] text-[var(--home-muted)] max-md:col-start-1 max-md:pl-12">
            {experience.position.map((position) => (
              <p
                className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between lg:gap-3"
                key={`${position.title}-${position.date}`}
              >
                <strong
                  className={cn(
                    editorialType.card,
                    'font-medium font-[family-name:var(--font-home-sans)] text-[var(--home-ink)]'
                  )}
                >
                  {position.title}
                </strong>
                <span
                  className={cn(
                    editorialType.micro,
                    'font-[family-name:var(--font-home-mono)] text-[var(--home-muted)]'
                  )}
                >
                  {position.date}
                </span>
              </p>
            ))}
          </div>
          <span
            aria-hidden="true"
            className="col-start-2 row-start-1 text-2xl group-open:rotate-45 md:col-start-3"
          >
            +
          </span>
        </summary>
        <p
          className={cn(
            editorialType.card,
            'max-w-[68ch] pb-6 text-[var(--home-muted)] md:ml-auto md:w-1/2'
          )}
        >
          {experience.description}
        </p>
      </details>
    )
  }

  return (
    <article className="home-featured-experience col-span-1 flex min-h-[27rem] min-w-0 flex-col justify-between overflow-hidden border border-[var(--home-line)] bg-[var(--home-surface)] p-[clamp(1.5rem,3vw,2.5rem)] transition-[background-color,color,border-color,transform] duration-200 hover:-translate-y-0.75 hover:border-[var(--home-accent-border)] md:col-span-6 lg:min-h-[31rem] motion-reduce:transform-none motion-reduce:transition-none">
      <div className="flex items-center justify-between">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden border border-[var(--home-line)] bg-[var(--home-panel-tint)] p-3">
          <Image
            loading="lazy"
            src={experience.logo}
            alt=""
            width={44}
            height={44}
            className={cn(
              'block max-h-full max-w-full object-contain',
              experience.logoClassName
            )}
          />
        </div>
        <span
          className={cn(
            editorialType.micro,
            'flex items-center gap-2.5 font-[family-name:var(--font-home-mono)] tracking-[0.07em] text-[var(--home-muted)] uppercase'
          )}
        >
          <i className="home-signal size-1.5 rounded-full" aria-hidden="true" />{' '}
          {statusLabels[experience.status]}
        </span>
      </div>

      <div className="mt-20 min-w-0">
        <div className="min-w-0">
          <p
            className={cn(
              editorialType.micro,
              'flex items-center gap-2 font-[family-name:var(--font-home-mono)] tracking-[0.08em] text-[var(--home-muted)] uppercase [&_img]:h-auto [&_img]:w-4'
            )}
          >
            <Image
              loading="lazy"
              src={experience.flag}
              alt=""
              width={18}
              height={18}
            />
            {experience.country}
          </p>
          <h3
            className={cn(
              'mt-3 max-w-full text-balance break-words font-[family-name:var(--font-home-display)] text-[clamp(2.4rem,5vw,5.6rem)] leading-[0.88] tracking-[-0.04em] text-[var(--home-ink)]',
              experience.headingClassName
            )}
          >
            {experience.company}
          </h3>
        </div>

        <div className="mt-8 border-t border-[var(--home-line)] pt-4">
          {experience.position.map((position) => (
            <p
              className="flex items-center justify-between gap-4"
              key={`${position.title}-${position.date}`}
            >
              <strong className="text-base font-medium xl:text-lg">
                {position.title}
              </strong>
              <span
                className={cn(
                  editorialType.micro,
                  'font-[family-name:var(--font-home-mono)] text-[var(--home-muted)]'
                )}
              >
                {position.date}
              </span>
            </p>
          ))}
        </div>

        <p
          className={cn(
            editorialType.card,
            'mt-5 max-w-2xl font-light text-[var(--home-muted)]'
          )}
        >
          {experience.description}
        </p>
      </div>
    </article>
  )
}
