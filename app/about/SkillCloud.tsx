'use client'

import Subtitle from '@components/ui/atoms/Subtitle'
import Title from '@components/ui/atoms/Title'
import { Section } from '@components/ui/molecules/Section'
import { skillCloud } from '@data/skills'
import { IconSearch } from '@tabler/icons-react'
import React, { useState } from 'react'

const SkillCloud = () => {
  const [query, setQuery] = useState<string>('')
  const filteredSkills = skillCloud.filter(skill => skill.tag.toLowerCase().includes(query.toLowerCase()))

  return (
    <Section>
      <div className="flex flex-col gap-4 w-full items-center justify-center">
        <Subtitle>Skill Cloud</Subtitle>
        <Title className="text-center">Libraries & Frameworks I&apos;ve worked with</Title>
        <span className="mb-4 text-sm text-[var(--text-secondary)]">Search if you want to know if I&apos;ve worked with a specific skill that you&apos;re looking for.</span>
        <div className="flex flex-wrap gap-4 justify-center w-full px-4 md:max-w-2xl mx-auto">
          <div className="w-full relative px-4 bg-[var(--bg-700)] border-1 border-[var(--bg-600)] rounded-full">
            <IconSearch className="w-4 h-4 mr-4 absolute left-2 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search Skills" className="text-sm w-[400px] text-[var(--text-secondary)]  outline-none p-2 pl-4" />
          </div>
        </div>
        <div className="flex flex-wrap gap-4 justify-center mt-4">
          {filteredSkills.map((skill, index) => {
            return (
              <div key={index} className={`text-sm bg-[var(--bg-700)] border-1 border-[var(--bg-600)] md:px-4 md:py-2 px-2 py-1 rounded-full`}>
                {skill.tag}
              </div>
            )
          })}
          {filteredSkills.length === 0 && <div className="text-sm text-center text-[var(--text-secondary)]">Oops! Skill not found, but contact me anyway, I&apos;ll try my best to help you.</div>}
        </div>
      </div>
    </Section>
  )
}

export default SkillCloud
