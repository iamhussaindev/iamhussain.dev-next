'use client'

import Subtitle from '@components/ui/atoms/Subtitle'
import Title from '@components/ui/atoms/Title'
import { Section } from '@components/ui/molecules/Section'
import { workExperience } from '@data/experience'
import React, { useState } from 'react'

const WorkExperience = () => {
  const [currentCompany, setCurrentCompany] = useState<number | null>(null)

  return (
    <Section>
      <div className="flex flex-col md:flex-row">
        <div className="flex w-full md:w-1/2 flex-col gap-2 h-fit relative md:sticky md:top-40">
          <Subtitle>Work Experience</Subtitle>
          <Title>Where I&apos;ve Worked</Title>
          <span className="text-md max-w-2xl text-[var(--text-secondary)]">I&apos;ve worked with some amazing companies and people in the last couple of years.</span>
        </div>
        <div className="flex w-full mt-4 md:mt-0 md:w-1/2 flex-col space-y-4">
          {workExperience
            .sort((a, b) => {
              const dateA = new Date(a.duration.split(' - ')[1])
              const dateB = new Date(b.duration.split(' - ')[1])
              return dateB.getTime() - dateA.getTime()
            })
            .map((experience, index) => (
              <div
                onClick={() => setCurrentCompany(index === currentCompany ? null : index)}
                key={experience.company}
                className="flex flex-col gap-2 pb-4 bg-[var(--bg-800)] rounded-lg p-4 border-1 border-[var(--bg-700)]">
                <div className="flex relative cursor-pointer justify-between gap-2 items-center">
                  <div className="flex w-full gap-4 items-center">
                    <img src={experience.image} alt={experience.company} className="w-10 h-10 max-w-10 max-h-10 rounded-full object-cover" />
                    <div className="w-full">
                      <h4 className="text-sm md:text-base">{experience.position}</h4>
                      <a href={experience?.link ? experience.link : ''} target="_blank" className={`text-sm text-[var(--text-secondary)] ${experience?.link ? 'underline' : ''}`} rel="noreferrer">
                        @{experience.company}
                      </a>
                      <p className="text-sm w-full block md:hidden mt-2 text-[var(--text-secondary)]">{experience.duration}</p>
                    </div>
                  </div>
                  <p className="hidden md:block text-sm w-full absolute right-0 text-right text-[var(--text-secondary)]">{experience.duration}</p>
                </div>
                {currentCompany === index && (
                  <ul className="flex flex-col gap-2 list-disc ml-6 mt-1">
                    {experience.points.map(point => (
                      <li className="text-sm text-[var(--text-secondary)]" key={point}>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
        </div>
      </div>
    </Section>
  )
}

export default WorkExperience
