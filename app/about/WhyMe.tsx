import Subtitle from '@components/ui/atoms/Subtitle'
import Title from '@components/ui/atoms/Title'
import { Section } from '@components/ui/molecules/Section'
import { chooseMe } from '@data/skills'
import React from 'react'

const WhyMe = () => {
  return (
    <Section>
      <div className="flex flex-col-reverse md:flex-row gap-16">
        <div className="w-full md:w-1/2 mt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {chooseMe.map(item => (
              <div key={item.title} className="flex overflow-hidden relative flex-col gap-2 p-6 md:p-6 bg-[var(--bg-800)] rounded-2xl border-1 border-[var(--bg-700)]">
                <span className="relative z-3">{item.icon}</span>
                <h1 className="text-lg md:text-lg tracking-wides font-bold">{item.title}</h1>
                <p className="text-sm md:text-sm leading-6 text-[var(--text-secondary)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="flex flex-col gap-2 h-fit top-40">
            <Subtitle>Why Me?</Subtitle>
            <Title>Engineering with Purpose, Speed & Precision</Title>
            <p className="text-md max-w-4xl mt-4 leading-8">
              I bring more than code — I bring craftsmanship, ownership, and results. With a solid track record in delivering scalable full-stack applications, my approach combines business thinking
              with clean, high-performance engineering. I’ve worked across startups, agencies, and global teams, and I understand what it takes to build software that’s not just functional — but
              strategic.
            </p>
            <div className="flex justify-between mt-8">
              <span className="flex flex-col items-center">
                <h1 className="text-4xl md:text-5xl font-bold">7+</h1>
                <p className="text-xs md:text-sm text-center max-w-20 md:max-w-full text-[var(--text-secondary)]">Years of Experience</p>
              </span>
              <span className="flex flex-col items-center">
                <h1 className="text-4xl md:text-5xl text-center font-bold">50+</h1>
                <p className="text-xs md:text-sm text-center max-w-20 md:max-w-full text-[var(--text-secondary)]">Projects Delivered</p>
              </span>
              <span className="flex flex-col items-center">
                <h1 className="text-4xl md:text-5xl text-center font-bold">25+</h1>
                <p className="text-xs md:text-sm text-center max-w-20 md:max-w-full text-[var(--text-secondary)]">Happy Clients</p>
              </span>
              <span className="flex flex-col items-center">
                <h1 className="text-4xl md:text-5xl font-bold">10+</h1>
                <p className="text-xs md:text-sm text-center max-w-20 md:max-w-full text-[var(--text-secondary)]">Tech Stack Mastery</p>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default WhyMe
