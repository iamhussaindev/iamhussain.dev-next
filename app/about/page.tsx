import Page from '@components/ui/templates/Page'
import { Metadata } from 'next'
import AboutSectionHero from './AboutSectionHero'
import SkillCloudMarquee from './SkillCloudMarquee'
import WorkExperience from './WorkExperience'
import WhyMe from './WhyMe'
import SkillCloud from './SkillCloud'

export const metadata: Metadata = {
  title: 'About | Hussain Dehgamwala',
  description: 'About Hussain Dehgamwala',
}

export default function About() {
  return (
    <Page>
      <AboutSectionHero />
      <SkillCloudMarquee />
      <WorkExperience />
      <WhyMe />
      <SkillCloud />
    </Page>
  )
}
