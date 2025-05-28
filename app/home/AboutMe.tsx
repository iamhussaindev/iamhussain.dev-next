'use client'

import { Section } from '@components/ui/molecules/Section'
import Subtitle from '@components/ui/atoms/Subtitle'
import { useLenis } from 'lenis/react'
import { useRef, useState } from 'react'
import Link from 'next/link'
const aboutMe =
  'I’m Hussain — a full-stack engineer with 6+ years of experience building high-performance web and mobile apps using React, Next.js, Node.js, NestJS, AWS, and Web3.js. I thrive at the intersection of design, logic, and scalability — crafting digital products that feel seamless and work reliably. Whether it’s architecting complex backends, refining user experiences, or shipping MVPs under pressure, I bring startup speed with production-level quality. I don’t just write code — I solve real problems. Currently open to freelance, collaborative projects, or anything ambitious enough to need a builder who genuinely cares.'

const AboutMe = () => {
  const aboutMeRef = useRef<HTMLParagraphElement>(null)
  const [visibleCount, setVisibleCount] = useState(0)

  useLenis(() => {
    if (aboutMeRef.current) {
      const isMobile = window.innerWidth < 768

      // for mobile visible ration should be slightly higher
      const speed = isMobile ? 1 : 1.3

      const rect = aboutMeRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight

      if (rect.top < windowHeight && rect.bottom > 0) {
        const visibleRatio = 1 - rect.top / windowHeight
        const clampedRatio = Math.max(0, Math.min(1, visibleRatio))
        const newCount = Math.floor(clampedRatio * aboutMe.length * speed)
        const clampedCount = Math.min(aboutMe.length, Math.max(0, newCount))

        setVisibleCount(clampedCount)
      } else {
        // If completely out of view (above or below), hide all
        setVisibleCount(0)
      }
    }
  })

  return (
    <Section>
      <div className="flex flex-col items-center gap-4">
        <Subtitle>ABOUT ME</Subtitle>
        <p ref={aboutMeRef} className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium md:font-semibold text-pretty text-center">
          {aboutMe.split('').map((char, index) => {
            return (
              <span
                style={{
                  opacity: index < visibleCount ? 1 : 0.2,
                  transition: 'opacity 0.2s ease',
                }}
                className="opacity-20 text-medium leading-10 text-[var(--text-primary)]"
                key={index}>
                {char}
              </span>
            )
          })}
        </p>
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
