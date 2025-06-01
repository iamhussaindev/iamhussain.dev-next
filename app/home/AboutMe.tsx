'use client'

import Subtitle from '@components/ui/atoms/Subtitle'
import { Section } from '@components/ui/molecules/Section'
import Link from 'next/link'
const aboutMe =
  'I’m Hussain — a full-stack engineer with 6+ years of experience building high-performance web and mobile apps using React, Next.js, Node.js, NestJS, AWS, and Web3.js. I thrive at the intersection of design, logic, and scalability — crafting digital products that feel seamless and work reliably. Whether it’s architecting complex backends, refining user experiences, or shipping MVPs under pressure, I bring startup speed with production-level quality. I don’t just write code — I solve real problems. Currently open to freelance, collaborative projects, or anything ambitious enough to need a builder who genuinely cares.'

const AboutMe = () => {
  return (
    <Section>
      <div className="flex flex-col items-center gap-4">
        <Subtitle>ABOUT ME</Subtitle>
        <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium md:font-semibold text-pretty text-center leading-10">{aboutMe}</p>
      </div>
      <div data-aos="fade" data-aos-delay="200" data-aos-duration="300" className="hidden md:flex flex-col items-center gap-4 mt-8">
        <Link href="/about" className="w-[200px] h-[40px] font-medium bg-[var(--text-primary)] text-[var(--text-inverse)] rounded-full flex items-center justify-center">
          More About me
        </Link>
      </div>
    </Section>
  )
}

export default AboutMe
