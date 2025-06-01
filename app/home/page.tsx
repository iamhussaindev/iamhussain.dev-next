import Page from '@components/ui/templates/Page'
import { Metadata } from 'next'
import AboutMe from './AboutMe'
import Expertise from './Expertise'
import HeroSections from './HeroSection'
import ProjectsHighLight from './ProjectsHighLight'
import Specialties from './Specialties'

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Hussain Dehgamwala - Fullstack Engineer',
    description: 'React, Next.js, Node.js, NestJS, AWS, Tailwind CSS, TypeScript, JavaScript, HTML, CSS',
    url: 'https://iamhussain.dev',
    siteName: 'Hussain Dehgamwala',
    images: ['https://iamhussain.dev/banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hussain Dehgamwala - Fullstack Engineer',
    description: 'React, Next.js, Node.js, NestJS, AWS, Tailwind CSS, TypeScript, JavaScript, HTML, CSS',
    images: ['https://iamhussain.dev/banner.png'],
  },
  alternates: {
    canonical: 'https://iamhussain.dev',
  },
  metadataBase: new URL('https://iamhussain.dev'),
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/manifest.json',
  keywords: ['Hussain Dehgamwala', 'Fullstack Engineer', 'React', 'Next.js', 'Node.js', 'NestJS', 'AWS', 'Tailwind CSS', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  authors: [{ name: 'Hussain Dehgamwala', url: 'https://iamhussain.dev' }],
  title: 'Hussain Dehgamwala - Fullstack Engineer',
  description: 'React, Next.js, Node.js, NestJS, AWS, Tailwind CSS, TypeScript, JavaScript, HTML, CSS',
}

export default function Home() {
  return (
    <Page>
      <HeroSections />
      <Specialties />
      <AboutMe />
      <ProjectsHighLight />
      <Expertise />
    </Page>
  )
}
