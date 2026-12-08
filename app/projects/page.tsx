import type { Metadata } from 'next'
import EditorialShell from '@/components/home/editorial-shell'
import Project from '@/components/home/project'

export const metadata: Metadata = {
  title: 'Projects | Katsuotz',
  description:
    'Selected software projects by Muhammad Irfan Fakhri spanning product systems, interface craft, and full-stack delivery.',
  alternates: {
    canonical: '/projects',
  },
}

export default function Projects() {
  return (
    <EditorialShell route="projects" showBackToTop>
      <Project showAllProjects variant="registry" />
    </EditorialShell>
  )
}
