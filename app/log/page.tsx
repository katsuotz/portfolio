import Link from 'next/link'
import { orcaArticle } from './2026/orca'
import styles from './log.module.css'

const archive = [
  {
    year: '2027',
    entries: [
      {
        date: '01/02',
        url: '/log/2027/second-brain',
        title: 'My Second Brain on two machines',
      },
      {
        date: '01/01',
        url: '/log/2027/jev',
        title: 'Jev and the limits of delegated decisions',
      },
      {
        date: '01/01',
        url: '/log/2027/agent-memory',
        title: 'Six days with OMP: 256 lessons and a lot of duplicates',
      },
      {
        date: '01/01',
        url: '/log/2027/local-rag',
        title: 'Local RAG: 100 questions for my project notes',
      },
      {
        date: '01/01',
        url: '/log/2027/fast-context',
        title: 'Fast Context: 7,410 files, CPU only',
      },
    ],
  },
  {
    year: '2026',
    entries: [
      {
        date: '12/31',
        url: '/log/2026/secretctl',
        title: 'Moving agent logins to Secretctl',
      },
      { ...orcaArticle, date: '12/25' },
      {
        date: '12/23',
        url: '/log/2026/qwen4-strata',
        title: 'Qwen4 in Strata on an RTX 4080 SUPER',
      },
      {
        date: '12/23',
        url: '/log/2026/windows-home-server',
        title: 'Immich and file sharing on my Windows PC',
      },
    ],
  },
  {
    year: '2025',
    entries: [
      {
        date: '07/14',
        url: '/log/2025/full-stack-web-performance-optimization-frontend-backend-database-strategies',
        title:
          'Full-Stack Web Performance Optimization: Frontend, Backend, and Database Strategies',
      },
    ],
  },
  {
    year: '2024',
    entries: [
      {
        date: '11/30',
        url: '/log/2024/2-weeks-in-new-zealand',
        title: '2 Weeks in New Zealand',
      },
    ],
  },
  {
    year: '2023',
    entries: [
      {
        date: '12/17',
        url: '/log/2023/esl-one-kuala-lumpur',
        title: 'ESL One Kuala Lumpur',
      },
    ],
  },
]

export default function Log() {
  return (
    <main id="main-content">
      <header className="flex items-baseline justify-between gap-4 border-b border-dotted border-slate-400 pb-4 dark:border-slate-600">
        <h1 className="text-3xl font-bold tracking-tight [text-shadow:1px_1px_0_var(--color-blue-200)] sm:text-4xl dark:text-white dark:[text-shadow:1px_1px_0_var(--color-blue-600)]">
          Otz's Log
        </h1>
        <span aria-hidden="true" className="text-blue-700 dark:text-blue-400">
          ~/log
        </span>
      </header>

      {archive.map(({ year, entries }) => (
        <section key={year} className="mt-7">
          <h2 className="mb-1 text-xl font-bold text-blue-700 dark:text-blue-400">
            {year}
            <span aria-hidden="true">/</span>
          </h2>
          <ul className={styles.tree}>
            {entries.map(({ date, url, title }) => (
              <li key={url}>
                <Link
                  href={url}
                  className="group grid items-baseline gap-y-1 py-2.5 leading-6 hover:text-blue-700 focus-visible:text-blue-700 active:text-blue-700 sm:grid-cols-[5ch_1fr] sm:gap-x-9 sm:pl-10 dark:hover:text-blue-400 dark:focus-visible:text-blue-400 dark:active:text-blue-400"
                >
                  <time
                    dateTime={`${year}-${date.replace('/', '-')}`}
                    className="text-sm tabular-nums text-slate-600 dark:text-slate-400"
                  >
                    <span className="sm:sr-only">{year}/</span>
                    {date}
                  </time>
                  <span className="relative text-pretty">
                    <span
                      aria-hidden="true"
                      className="absolute -left-4 font-bold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 sm:-left-6"
                    >
                      &gt;
                    </span>
                    {title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
