import About from '@/components/home/about'
import Banner from '@/components/home/banner'
import Credentials from '@/components/home/credentials'
import EditorialShell from '@/components/home/editorial-shell'
import PersonalProjects from '@/components/home/personal-projects'
import Photography from '@/components/home/photography'
import Project from '@/components/home/project'
import WorkExperience from '@/components/home/work-experience'

export default function Home() {
  return (
    <EditorialShell route="home">
      <Banner />
      <About />
      <Project showAllProjects={false} variant="bento" />
      <PersonalProjects featured />
      <WorkExperience />
      <Credentials />
      <Photography />
    </EditorialShell>
  )
}
