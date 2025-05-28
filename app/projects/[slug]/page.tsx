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
    openGraph: {
      title: `${post?.title} | Projects - Hussain Dehgamwala`,
      description: post?.content,
      images: [post?.images[0] || 'https://iamhussain.dev/banner.png'],
      url: `https://iamhussain.dev/projects/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post?.title} | Projects - Hussain Dehgamwala`,
      description: post?.content,
      images: [post?.images[0] || ''],
    },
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
