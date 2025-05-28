import Page from '@components/ui/templates/Page'
import ProjectsHighLight from 'app/home/ProjectsHighLight'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects | Hussain Dehgamwala',
  description: 'Projects by Hussain Dehgamwala',
}

export default function Projects() {
  return (
    <Page>
      <ProjectsHighLight allProjects={true} />
    </Page>
  )
}
