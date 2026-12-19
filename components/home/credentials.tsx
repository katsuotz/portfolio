import Image from 'next/image'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'

const achievements = [
  {
    position: '1st Position',
    title: 'Virtual Skills Competition — International Online Exhibition',
    organizer: 'WorldSkills India',
    year: '2020',
    url: 'https://drive.google.com/drive/folders/1sTD1GAHAHJDOBkiFuiP5bqEFFXgWaey-?usp=drive_link',
  },
  {
    position: 'Best Student Game Developer',
    title: 'Jawara Games Indonesia',
    organizer: 'Hago Indonesia',
    year: '2019',
    url: 'https://drive.google.com/file/d/18y72Ec0a8OiRyIYYDJorMAAKELELNTMp/view?usp=drive_link',
  },
  {
    position: '1st Winner',
    title: 'National Selection Web Technologies',
    organizer: 'Ministry of Manpower Indonesia',
    year: '2019',
    url: 'https://drive.google.com/file/d/19qznZ5Urq5sVVPcESLdVkNpgImlD4i1s/view?usp=drive_link',
  },
  {
    position: 'Gold Medal',
    title: 'LKS Web Design & Development',
    organizer: 'Ministry of Education and Culture Indonesia',
    year: '2018',
    url: 'https://drive.google.com/file/d/10sOrssOTDtQphctoZLxqcFMmm3Ab8Jj1/view?usp=drive_link',
  },
]

const skillGroups = [
  {
    label: 'Interfaces',
    skills: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Vue',
      'Nuxt',
      'Svelte',
      'Tailwind CSS',
    ],
  },
  {
    label: 'Systems',
    skills: ['Node.js', 'Go', 'Python', 'PHP', 'Laravel', 'Vitest'],
  },
  {
    label: 'Data',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
]

const education = [
  {
    logo: '/education/unikom.webp',
    school: 'Universitas Komputer Indonesia',
    degree: 'Bachelor Degree',
    subject: 'Information System',
    year: '2023',
  },
  {
    logo: '/education/smkn4.webp',
    school: 'SMK Negeri 4 Bandung',
    degree: 'Vocational High School',
    subject: 'Software Engineering',
    year: '2018',
  },
]

export default function Credentials() {
  return (
    <section
      id="credentials"
      className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-5 py-10 md:px-8 md:py-14 lg:px-16"
    >
      <h2 className="sr-only">Credentials</h2>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-12 md:gap-y-16">
        <article className="md:col-span-1">
          <h3 className="border-b border-[var(--home-line)] pb-4 text-2xl font-medium tracking-tight">
            Education
          </h3>
          <div>
            {education.map((item) => (
              <div
                className="grid grid-cols-[auto_1fr] gap-4 border-b border-[var(--home-line)] py-5 last:border-b-0"
                key={item.school}
              >
                <div className="grid size-12 place-items-center [&_img]:h-full [&_img]:w-full [&_img]:object-contain">
                  <Image
                    loading="lazy"
                    src={item.logo}
                    alt=""
                    width={64}
                    height={64}
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className={cn(
                      'font-[family-name:var(--font-home-mono)] text-[var(--home-accent)]',
                      editorialType.micro
                    )}
                  >
                    {item.year}
                  </p>
                  <h4 className="mt-1.5 text-[clamp(1.1rem,2vw,1.55rem)] leading-[1.15] font-medium">
                    {item.school}
                  </h4>
                  <span
                    className={cn(
                      'mt-2 block text-[var(--home-muted)]',
                      editorialType.secondary
                    )}
                  >
                    {item.degree} · {item.subject}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="md:col-span-1">
          <h3 className="border-b border-[var(--home-line)] pb-4 text-2xl font-medium tracking-tight">
            Recognition
          </h3>
          <div>
            {achievements.map((achievement) => (
              <a
                href={achievement.url}
                target="_blank"
                rel="noreferrer"
                className="group/award grid min-h-20 grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-[var(--home-subtle-line-strong)] py-4 last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)]"
                key={achievement.title}
              >
                <span
                  className={cn(
                    'font-[family-name:var(--font-home-mono)] text-[var(--home-accent)]',
                    editorialType.micro
                  )}
                >
                  {achievement.year}
                </span>
                <span className="min-w-0">
                  <strong
                    className={cn('block font-medium', editorialType.card)}
                  >
                    {achievement.position}
                  </strong>
                  <small
                    className={cn(
                      'mt-1 block font-light text-[var(--home-muted)]',
                      editorialType.secondary
                    )}
                  >
                    {achievement.title} · {achievement.organizer}
                  </small>
                </span>
                <ArrowUpRightIcon
                  className="size-4 text-[var(--home-muted)] transition-[color,transform] duration-200 group-hover/award:-translate-y-0.5 group-hover/award:translate-x-0.5 group-hover/award:text-[var(--home-accent)] motion-reduce:transform-none motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </article>

        <article className="md:col-span-2">
          <h3 className="border-b border-[var(--home-line)] pb-4 text-2xl font-medium tracking-tight">
            Tools
          </h3>
          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                className="border-b border-[var(--home-line)] py-5 last:border-b-0 md:border-b-0 md:border-l md:pl-6 md:first:border-l-0"
                key={group.label}
              >
                <p
                  className={cn(
                    'mb-4 font-[family-name:var(--font-home-sans)] font-medium text-[var(--home-ink)]',
                    editorialType.micro
                  )}
                >
                  {group.label}
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  {group.skills.map((skill) => (
                    <li
                      className={cn(
                        'text-[var(--home-muted)]',
                        editorialType.secondary
                      )}
                      key={skill}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}
