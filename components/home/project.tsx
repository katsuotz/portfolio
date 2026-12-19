import ProjectItem, { ProjectType } from '@/components/home/project-item'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'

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
        'A no-code platform for building and running AI-powered business workflows via a visual drag-and-drop builder.',
      image: {
        alt: 'Shieldbase workflow editor with connected steps for staff onboarding',
        src: '/project/shieldbase.webp',
        width: 1419,
        height: 720,
      },
      highlight: true,
    },
    {
      logo: '/work/farmbyte.webp',
      name: 'FarmByte OMS',
      year: '2025',
      tag: 'Agritech',
      description:
        'A platform to manage orders from quotation to logistics, inbound, and grading.',
      image: {
        alt: 'FarmByte order list with filters and a table of order details',
        src: '/project/farmbyte_oms.webp',
        width: 902,
        height: 720,
      },
      highlight: true,
    },
    {
      logo: '/project/spmb.webp',
      name: 'SPMB/PPDB Jawa Barat',
      year: '2019 - 2025',
      tag: 'Education',
      description:
        'An all-in-one web app for students in West Java, enabling seamless high school registration by providing a user-friendly platform with over 1 million users.',
      image: {
        alt: 'West Java admissions sign-in form with username and password fields',
        src: '/project/ppdb-1.webp',
        width: 856,
        height: 609,
      },
      highlight: true,
    },
    {
      logo: '/work/paxel.webp',
      name: 'Paxel CMS',
      year: '2022 - 2025',
      tag: 'Logistics',
      description:
        'A logistics CMS that manages first-mile pickup, middle-mile, and last-mile delivery to ensure smooth and reliable operations.',
      image: {
        alt: 'Paxel task list with status indicators and filters',
        src: '/project/paxel-cms.webp',
        width: 1025,
        height: 744,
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
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-5 pb-12 sm:px-8 lg:px-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--home-line)] pt-5 pb-8">
          <h2 className="font-[family-name:var(--font-home-display)] text-[clamp(2.15rem,6vw,6rem)] leading-[1.08] font-medium tracking-[-0.04em] uppercase">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm hover:underline"
          >
            All projects <ArrowUpRightIcon aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-16">
          {filteredProject.map((project, index) => (
            <div
              key={project.name}
              className="md:col-span-7 md:first:col-span-12 md:nth-[3n]:col-span-5 md:nth-[3n]:mt-20 md:nth-[3n+4]:col-span-9 md:nth-[3n+4]:col-start-4"
            >
              <ProjectItem
                project={project}
                variant="bento"
                priority={index === 0}
              />
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-20 lg:px-16"
    >
      <div className="mb-8 grid items-end gap-4 border-b border-[var(--home-line)] py-6 sm:mb-12 sm:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.48fr)] lg:gap-x-12">
        <h1 className="text-balance font-[family-name:var(--font-home-display)] text-[clamp(3.1rem,9.5vw,9rem)] leading-none font-medium tracking-[-0.045em] text-[var(--home-ink)] uppercase">
          Projects
        </h1>
        <p
          className={cn(
            editorialType.body,
            'max-w-[52ch] text-[var(--home-muted)]'
          )}
        >
          Products, platforms, and experiments spanning AI, operations,
          education, logistics, and the public sector.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {filteredProject.map((project, index) => (
          <ProjectItem
            key={project.name}
            project={project}
            variant="registry"
            priority={index < 2}
          />
        ))}
      </div>
      <Link
        className="mt-14 flex items-center justify-between border-t border-[var(--home-line)] py-6 text-2xl"
        href="/showcase"
      >
        Showcases <ArrowUpRightIcon aria-hidden="true" />
      </Link>
    </section>
  )
}
