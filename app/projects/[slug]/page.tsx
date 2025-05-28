import Page from '@components/ui/templates/Page'
import ProjectDetail from '../ProjectDetail'
import { Metadata } from 'next'
import { getProjectBySlug } from '@data/projects'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug

  const post = await getProjectBySlug(slug)

  return {
    title: `${post?.title} | Projects - Hussain Dehgamwala`,
    description: post?.content,
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const slug = (await params).slug

  return (
    <Page>
      <ProjectDetail slug={slug} />
    </Page>
  )
}
