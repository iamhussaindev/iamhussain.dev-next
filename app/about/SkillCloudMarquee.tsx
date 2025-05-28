import { Section } from '@components/ui/molecules/Section'
import { skillIcons } from '@data/skills'
import React from 'react'
import Marquee from 'react-fast-marquee'

const SkillCloudMarquee = () => {
  return (
    <Section>
      <div className="flex flex-col gap-4 w-full">
        <span className="text-md w-full text-center text-[var(--text-secondary)]">Mastered Skills & Technologies</span>
        <div className="h-[1px] w-full bg-[var(--bg-700)]" />
        <div className="flex flex-wrap gap-4 py-4 md:py-8">
          <div className="overflow-hidden relative">
            <div className="pointer-events-none absolute z-10 inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[var(--bg-900)]"></div>
            <div className="pointer-events-none absolute z-10 inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[var(--bg-900)]"></div>
            <Marquee speed={50} autoFill>
              {skillIcons.map(skill => (
                <div key={skill.name} className="flex ml-16 items-center gap-2">
                  {skill.icon}
                  <span>{skill.name}</span>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
        <div className="h-[1px] w-full bg-[var(--bg-700)]" />
      </div>
    </Section>
  )
}

export default SkillCloudMarquee
