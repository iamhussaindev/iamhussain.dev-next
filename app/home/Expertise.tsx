'use client'

import { Section } from '@components/ui/molecules/Section'
import Subtitle from '@components/ui/atoms/Subtitle'
import Title from '@components/ui/atoms/Title'
import { skillIcons } from '@data/skills'
import { IconCode, IconDeviceMobileCode, IconServerBolt, IconSparkles, IconChevronUp } from '@tabler/icons-react'
import { useState } from 'react'
import Marquee from 'react-fast-marquee'

const mainSkills = [
  {
    image: '/images/web-dev.png',
    name: 'Frontend Development',
    icon: <IconCode />,
    description:
      'Crafting high-performance, visually captivating web interfaces using Next.js, React, Tailwind CSS, Framer Motion, and GSAP. Specializing in pixel-perfect dashboards, animated UIs, conversion-focused landing pages, and complex user experiences optimized for performance and accessibility.',
  },
  {
    image: '/images/backend-dev.png',
    name: 'Backend Development',
    icon: <IconServerBolt />,
    description:
      'Developing smooth, native-like mobile experiences using React Native, integrated with powerful APIs and real-time features. Ensuring cross-platform compatibility, performance, and modern UI practices. Capable of building mobile-facing APIs and handling backend logic to power advanced app capabilities.',
  },
  {
    image: '/images/mobile-app-dev.png',
    name: 'Mobile Development',
    icon: <IconDeviceMobileCode />,
    description:
      'Building sleek, high-performance mobile applications using React Native with deep integration of native Android and iOS features. Experienced in creating visually appealing interfaces, connecting mobile apps to robust APIs, and leveraging native modules for enhanced functionality such as push notifications, camera access, background tasks, and platform-specific optimizations.',
  },
  {
    image: '/images/ui-ux.png',
    name: 'UI/UX Design',
    icon: <IconSparkles />,
    description:
      'Designing user-centric interfaces for SaaS dashboards, analytics platforms, and consumer apps. Skilled in transforming business goals into intuitive flows, clean layouts, and effective visual hierarchies. Delivering experiences enhanced with KPIs, charts, and microinteractions, often incorporating AI-driven components like recommendations or smart inputs.',
  },
]

const Expertise = () => {
  const [activeSkill, setActiveSkill] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<string>(mainSkills[0].image)

  return (
    <Section>
      <div className="flex flex-col gap-2">
        <Subtitle>MY EXPERTISE</Subtitle>
        <Title>Skills & Technologies</Title>
      </div>
      <div className="flex flex-col md:flex-row gap-8 gap-x-16">
        <div className="w-full">
          <div className="flex flex-col py-4 pt-8 gap-5">
            {mainSkills.map((skill, index) => (
              <div
                onClick={() => {
                  if (activeSkill === skill.name) {
                    setActiveSkill(null)
                    setSelectedImage(mainSkills[0].image)
                  } else {
                    setActiveSkill(skill.name)
                    setSelectedImage(skill.image)
                  }
                }}
                className="overflow-hidden border-1 transition-all duration-300  bg-[var(--bg-800)] cursor-pointer border-[var(--bg-700)] p-5 rounded-2xl"
                key={index}>
                <div className="flex justify-between">
                  <div className="flex gap-5 items-center">
                    <div>{skill.icon}</div>
                    <div>{skill.name}</div>
                  </div>
                  <div className="cursor-pointer flex items-center">
                    <IconChevronUp
                      style={{
                        transform: activeSkill === skill.name ? 'rotate(0deg)' : 'rotate(180deg)',
                      }}
                      className="transition-all duration-300 size-5"
                    />
                  </div>
                </div>
                {activeSkill === skill.name && (
                  <div className="bg-[var(--bg-800)] overflow-hidden border-[var(--bg-700)] p-5 rounded-2xl">
                    <p data-aos="fade-in" data-aos-delay={100}>
                      {skill.description}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="w-full">
          <div className="w-full cursor-pointer group h-full rounded-2xl md:rounded-4xl overflow-hidden max-h-[250px] object-center md:max-h-[400px]  max-w-full relative">
            {selectedImage && <img alt="skill" src={selectedImage} className="group-hover:scale-105 transition-all duration-300 w-full h-full object-cover" />}
          </div>
        </div>
      </div>
      <div className="flex gap-24 mt-8 md:mt-16">
        <Marquee speed={50} autoFill>
          {skillIcons.map(skill => (
            <div key={skill.name} className="flex ml-4 md:ml-16 md:bg-transparent bg-[var(--bg-800)] px-8 py-2 md:px-8 md:py-2 rounded-full md:rounded-2xl items-center gap-2">
              {skill.icon}
              <span className="text-sm md:text-base">{skill.name}</span>
            </div>
          ))}
        </Marquee>
      </div>
    </Section>
  )
}

export default Expertise
