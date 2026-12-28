import {
  ArrowRightIcon,
  ArrowUpRightIcon,
} from '@phosphor-icons/react/dist/ssr'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'
import styles from './project.module.css'

const tools = [
  {
    name: 'Pod Control',
    href: 'https://orca.dev/plugins/katsuotz/pod-control',
    destination: 'Orca Marketplace',
    kind: 'Orca plugin',
    description:
      'Review Git diffs and stage individual lines across local and remote repositories.',
    featured: true,
  },
  {
    name: 'Simple Model Picker',
    href: 'https://github.com/katsuotz/simple-model-picker',
    destination: 'GitHub',
    kind: 'Oh My Pi plugin',
    description:
      'Search by model or provider and choose a reasoning level without leaving the terminal.',
    featured: true,
  },
  {
    name: 'DisableDefenderW11',
    href: 'https://github.com/katsuotz/DisableDefenderW11',
    destination: 'GitHub',
    kind: 'PowerShell utility',
    description:
      'A terminal interface for disabling and restoring Microsoft Defender on Windows 10 and 11.',
    featured: false,
  },
]

export const personalProjectCount = tools.length

export default function PersonalProjects({
  featured = false,
}: {
  featured?: boolean
}) {
  return (
    <section
      id="personal-projects"
      aria-labelledby="personal-projects-title"
      className={
        featured
          ? 'mx-auto w-full max-w-[1440px] scroll-mt-24 px-5 pb-10 md:px-8 md:pb-14 lg:px-16'
          : styles.personal
      }
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 pb-5 md:pb-7">
        <h2
          id="personal-projects-title"
          className="text-[clamp(2.15rem,6vw,6rem)] leading-[1.08] font-medium tracking-[-0.04em] uppercase"
        >
          Personal projects
        </h2>
        {featured && (
          <a
            href="/projects#personal"
            className="inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline"
          >
            View all<span className="sr-only"> personal projects</span>{' '}
            <ArrowRightIcon aria-hidden="true" />
          </a>
        )}
      </div>
      <ul className="divide-y divide-[var(--home-line)] border-y border-[var(--home-line)]">
        {tools.map(
          ({ name, href, destination, kind, description, featured: onHome }) =>
            featured && !onHome ? null : (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/tool grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-6 md:gap-x-8 md:py-8 lg:grid-cols-[minmax(0,1fr)_12rem_auto]"
                >
                  <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-medium tracking-[-0.03em] underline-offset-4 group-hover/tool:underline group-focus-visible/tool:underline">
                    {name}
                    <span className="sr-only"> on {destination}</span>
                  </h3>
                  <span
                    className={cn(
                      editorialType.micro,
                      'col-start-1 font-[family-name:var(--font-home-mono)] text-[var(--home-muted)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-self-end'
                    )}
                  >
                    {kind}
                  </span>
                  <p
                    className={cn(
                      editorialType.card,
                      'col-span-full max-w-[70ch] text-[var(--home-muted)] lg:col-span-1 lg:col-start-1'
                    )}
                  >
                    {description}
                  </p>
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="col-start-2 row-start-1 size-6 transition-transform duration-200 group-hover/tool:-translate-y-0.5 group-hover/tool:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none lg:col-start-3 lg:row-span-2 lg:row-start-1"
                  />
                </a>
              </li>
            )
        )}
      </ul>
    </section>
  )
}
