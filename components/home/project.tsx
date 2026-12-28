import PersonalProjects, {
  personalProjectCount,
} from '@/components/home/personal-projects'
import ProjectItem, { ProjectType } from '@/components/home/project-item'
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'
import styles from './project.module.css'

export interface ProjectProps {
  showAllProjects?: boolean
  variant?: 'bento' | 'registry'
}

export default function Project({
  showAllProjects = false,
  variant = 'registry',
}: ProjectProps) {
  const projects: ProjectType[] = [
    {
      logo: '/work/shieldbase.webp',
      name: 'Shieldbase AI',
      year: '2025 - Now',
      tag: 'AI',
      description:
        'Teams build AI workflows without writing code. One Shieldbase workflow turns a floor plan into four 3D views and a video.',
      image: {
        alt: 'Shieldbase workflow that turns a floor plan into four 3D views and a video',
        src: '/project/shieldbase.webp',
        width: 2400,
        height: 1680,
      },
      caseStudy: {
        role: 'Software Engineer',
        contribution:
          'I helped bring AI models, data, and agents into one workspace so teams could connect them in a drag-and-drop editor.',
      },
      highlight: true,
    },
    {
      logo: '/work/farmbyte.webp',
      name: 'FarmByte OMS',
      year: '2025',
      tag: 'Agritech',
      description:
        'FarmByte manages orders from the initial quote through shipping, receiving, and grading.',
      image: {
        alt: 'FarmByte order list with filters and a table of order details',
        src: '/project/farmbyte_oms.webp',
        width: 902,
        height: 720,
      },
      caseStudy: {
        role: 'Frontend Developer',
        contribution:
          'I built reusable UI components, integrated APIs, and refined the order management logic in FarmByte’s web apps.',
      },
      highlight: true,
    },
    {
      logo: '/project/spmb.webp',
      name: 'SPMB/PPDB Jawa Barat',
      year: '2019 - 2025',
      tag: 'Education',
      description:
        'About 1.5 million people visited West Java’s high school admissions portal during the 2025 intake. A total of 570,874 students completed registration.',
      image: {
        alt: 'SPMB Jabar 2025 registration confirmation with a five-step progress bar and document upload',
        src: '/project/ppdb-1.webp',
        width: 1229,
        height: 473,
      },
      caseStudy: {
        role: 'Full-Stack Developer',
        contribution:
          'I worked on performance for West Java’s school admissions portal. We cached settings in the browser and student records in Redis to cut repeat API calls and database queries.',
        writeup: {
          href: '/log/2025/full-stack-web-performance-optimization-frontend-backend-database-strategies',
          label: 'Read the 2025 performance write-up',
        },
      },
      highlight: true,
    },
    {
      logo: '/work/paxel.webp',
      name: 'Paxel CMS',
      year: '2022 - 2025',
      tag: 'Logistics',
      description:
        'Paxel’s logistics system tracks shipments from pickup through transit to final delivery.',
      image: {
        alt: 'Paxel CMS table of customer ratings and comments',
        src: '/project/paxel-cms.webp',
        width: 1025,
        height: 744,
      },
      caseStudy: {
        role: 'Full-Stack Developer',
        contribution:
          'I maintained and improved the tools that customers, businesses, and warehouse teams use to manage shipments at Paxel.',
      },
      highlight: true,
    },
    {
      logo: '/project/transkripid.svg',
      name: 'Transkrip.id',
      year: '2024',
      tag: 'AI',
      description:
        'A project to Transcribe Audio/Video to Text with AI Technology.',
      image: {
        alt: 'Transkrip.id transcription page with an audio upload area and supported platforms',
        src: '/project/transkripid.webp',
        width: 1424,
        height: 720,
      },
      url: 'https://transkrip.id/',
      highlight: true,
    },
    {
      logo: '/project/dota.webp',
      name: 'Dreamocel Portfolio',
      year: '2023',
      tag: 'Portfolio',
      description:
        'A single page portfolio website for Professional Esports Dota 2 Player.',
      image: {
        alt: 'Dreamocel portfolio opening with a portrait of the player in a team jersey',
        src: '/project/dreamocel-web.jpg',
        width: 1447,
        height: 720,
      },
      url: 'https://dreamocel.katsuotz.com/',
      highlight: true,
    },
    {
      logo: '/project/cek-reputasi.webp',
      name: 'Cek Reputasi',
      year: '2023',
      tag: 'Politics',
      description:
        'UI Slicing Web App for analyzing political election data, offering insights into candidate historical data.',
      image: {
        alt: 'Cek Reputasi analysis results with a circular score and progress bars',
        src: '/project/cek-reputasi-1.webp',
        width: 1350,
        height: 950,
      },
    },
    {
      logo: '/project/sgara-book.webp',
      name: 'Sgara Book',
      year: '2020 - 2022',
      tag: 'Agritech',
      description:
        'An AI-driven farm management system to monitor farms on a daily basis from day one to harvest.',
      image: {
        alt: 'Sgara Book dashboard with pond records and a sidebar menu',
        src: '/project/sgara-book-1.webp',
        width: 1074,
        height: 720,
      },
      url: 'https://book.sgara.id/',
      highlight: true,
    },
    {
      logo: '/project/edunex.webp',
      name: 'Edunex ITB',
      year: '2020 - 2022',
      tag: 'Education',
      description:
        'A customizable LMS designed for students and lecturers in ITB (Bandung Institute of Technology).',
      image: {
        alt: 'Edunex sign-in screen beside a campus illustration',
        src: '/project/edunex-1.webp',
        width: 1282,
        height: 676,
      },
      url: 'https://edunex.itb.ac.id/',
      highlight: true,
    },
    {
      logo: '/education/unikom.webp',
      name: 'Cisco Network Education',
      year: '2021',
      tag: 'Education',
      description:
        'A web app for managing Unikom students who have taken a network class.',
      image: {
        alt: 'Cisco Network Education sign-in form for a school account',
        src: '/project/ccna.webp',
        width: 817,
        height: 438,
      },
    },
    {
      logo: '/achievement/kemdikbud.webp',
      name: 'Virtual Exhibition LKS',
      year: '2020',
      tag: 'Education',
      description:
        'A 3d virtual showcase exhibition in Ministry of Education and Culture Indonesia yearly event for Vocational School.',
      image: {
        alt: 'Virtual exhibition hall with illuminated displays on both sides',
        src: '/project/virtual-exhibition.webp',
        width: 730,
        height: 410,
      },
      highlight: false,
    },
    {
      logo: '/achievement/kemnaker.webp',
      name: 'eModul',
      year: '2020',
      tag: 'Education',
      description: 'Online e-book library for Ministry of Manpower Indonesia.',
      image: {
        alt: 'Digital module library with illustrated book covers',
        src: '/project/emodul.webp',
        width: 730,
        height: 410,
      },
      highlight: false,
    },
    {
      logo: '/work/someah.webp',
      name: 'Pantau Covid-19',
      year: '2020',
      tag: 'Healthcare',
      description:
        "A web application designed to monitor the COVID virus's transmission within Indonesia.",
      image: {
        alt: 'COVID-19 dashboard with a regional map of Indonesia',
        src: '/project/pantau-covid.webp',
        width: 730,
        height: 410,
      },
    },
    {
      logo: '/project/middle-space.webp',
      name: 'Middle Space',
      year: '2019',
      tag: 'Game',
      description:
        'Middle Space is an exhilarating shooter space game where players take on the role of a high-tech aircraft spaceship navigating through the vast cosmos.',
      image: {
        alt: 'Middle Space gameplay with a spaceship, asteroids and a combo counter',
        src: '/project/middle-space-gameplay.jpg',
        width: 1121,
        height: 796,
      },
      url: 'https://middle-space.katsuotz.com',
    },
    {
      logo: '/education/smkn4.webp',
      name: 'eSchool',
      year: '2017 - 2018',
      tag: 'Education',
      description:
        'A web app to manage all aspects of school including student enrollment, teacher management, subject allocation, and scheduling.',
      image: {
        alt: 'eSchool dashboard with summary tiles above a data table',
        src: '/project/eschool.webp',
        width: 1447,
        height: 720,
      },
      url: 'https://eschool.smkn4bdg.sch.id/',
    },
    {
      logo: '/education/smkn4.webp',
      name: 'SMKN 4 Landing Page',
      year: '2017',
      tag: 'Education',
      description: 'A customizable Landing Page and CMS for SMKN 4 Bandung.',
      image: {
        alt: 'SMKN 4 Bandung homepage with a classroom photograph',
        src: '/project/smkn4-landing-page.webp',
        width: 918,
        height: 460,
      },
      url: 'https://smkn4bdg.sch.id/',
    },
  ]

  const filteredProject = showAllProjects
    ? projects
    : variant === 'bento'
      ? projects.slice(0, 4)
      : projects.filter((e) => e.highlight)

  if (variant === 'bento') {
    return (
      <section
        id="selected-work"
        aria-labelledby="selected-work-title"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-5 pb-12 md:px-8 md:pb-20 lg:px-16"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-[var(--home-line)] pt-6 pb-4 md:pt-8 md:pb-6">
          <h2
            id="selected-work-title"
            className="font-[family-name:var(--font-home-display)] text-[clamp(2.6rem,6vw,6rem)] leading-none font-medium tracking-[-0.04em] uppercase"
          >
            Selected projects
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)]"
          >
            All projects <ArrowRightIcon aria-hidden="true" />
          </Link>
        </div>
        {filteredProject.map((project, index) => (
          <ProjectItem
            key={project.name}
            project={project}
            variant="bento"
            imageFirst={index % 2 === 1}
          />
        ))}
      </section>
    )
  }

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-20 lg:px-16"
    >
      <div className="grid items-end gap-4 py-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.48fr)] lg:gap-x-12">
        <h1 className="text-balance font-[family-name:var(--font-home-display)] text-[clamp(3.1rem,9.5vw,9rem)] leading-none font-medium tracking-[-0.045em] text-[var(--home-ink)] uppercase">
          Projects
        </h1>
        <div>
          <p
            className={cn(
              editorialType.body,
              'max-w-[52ch] text-[var(--home-muted)]'
            )}
          >
            Personal tools and work in AI, logistics, education, agriculture,
            and the public sector.
          </p>
          <Link
            href="/showcase"
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-[var(--home-line)] underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Competition demos &amp; source code
            <ArrowRightIcon aria-hidden="true" className="shrink-0" />
          </Link>
        </div>
      </div>

      <nav
        aria-label="Filter projects"
        className={cn(
          styles.filters,
          'flex flex-wrap gap-x-4 border-b border-[var(--home-line)] sm:gap-x-8'
        )}
      >
        {[
          {
            id: 'all',
            label: 'All',
            count: filteredProject.length + personalProjectCount,
          },
          {
            id: 'professional',
            label: 'Professional',
            count: filteredProject.length,
          },
          { id: 'personal', label: 'Personal', count: personalProjectCount },
        ].map(({ id, label, count }) => (
          <a
            key={id}
            id={id}
            href={`#${id}`}
            className="inline-flex scroll-mt-[min(55vh,28rem)] items-center gap-1.5 border-b-2 border-transparent text-sm font-medium text-[var(--home-muted)] hover:text-[var(--home-ink)] sm:gap-2 sm:text-base"
          >
            {label}
            <span className="font-[family-name:var(--font-home-mono)] text-xs">
              {count}
            </span>
            <span className={cn(styles.current, 'sr-only')}>
              current filter
            </span>
          </a>
        ))}
      </nav>

      <div
        className={cn(
          styles.gallery,
          'mt-8 grid grid-cols-1 gap-x-10 gap-y-16 sm:mt-12 md:grid-cols-2'
        )}
      >
        {filteredProject.map((project, index) => (
          <ProjectItem
            key={project.name}
            project={project}
            variant="registry"
            priority={index < 2}
          />
        ))}
      </div>
      <PersonalProjects />
      <Link
        className="mt-14 flex items-center justify-between border-t border-[var(--home-line)] py-6 text-2xl"
        href="/showcase"
      >
        Showcases <ArrowRightIcon aria-hidden="true" />
      </Link>
    </section>
  )
}
