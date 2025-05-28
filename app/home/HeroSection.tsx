'use client'

import { Section } from '@components/ui/molecules/Section'
import { IconBrandLinkedin, IconBrandGithub, IconBrandUpwork, IconBrandInstagram } from '@tabler/icons-react'
import Link from 'next/link'
import { initAnalytics } from '@lib/config/firebase'
import { useEffect } from 'react'
import { logEvent } from 'firebase/analytics'

const HeroSections = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/iamhussaindev',
      icon: <IconBrandLinkedin />,
      brandColor: '#0077B5',
    },
    {
      name: 'Github',
      url: 'https://github.com/iamhussaindev',
      icon: <IconBrandGithub />,
      brandColor: '#181717',
    },
    {
      name: 'Upwork',
      url: 'https://www.upwork.com/freelancers/~01495b511d737891f4?mp_source=share',
      icon: <IconBrandUpwork />,
      brandColor: '#6FDA44',
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/being.hussy',
      icon: <IconBrandInstagram />,
      brandColor: '#E1306C',
    },
  ]

  useEffect(() => {
    initAnalytics().then(analytics => {
      if (analytics) {
        logEvent(analytics, 'page_view')
      }
    })
  }, [])

  return (
    <Section>
      <div className="flex flex-col gap-4 w-full">
        <span>
          <span className="text-lg md:text-xl">Hey, This is Hussain</span>
        </span>
        <h1 className="text-4xl md:text-6xl font-bold max-w-xl lg:max-w-3xl text-[var(--text-primary)]">
          Solving real problems with <br className="hidden md:block" />
          <span className="text-highlight-primary">clean code</span>, sharp design, and bold intent.
        </h1>
      </div>
      <div className="flex flex-col md:flex-row w-full items-center gap-4 mt-8">
        <div className="relative w-full">
          <div aria-hidden="true" className="absolute inset-0 flex items-center w-[100%]">
            <div className="w-full border-t border-[var(--bg-700)]" />
          </div>
        </div>
        <span data-aos="fade" data-aos-delay="200" data-aos-duration="300" className="text-lg text-[var(--text-secondary)] text-pretty min-w-[50%] flex justify-end">
          Collaborating with global teams to craft robust, user-focused full-stack applications that merge seamless UX with business-driven engineering.
        </span>
        <div className="flex justify-start mt-4 w-full items-center md:hidden">
          <Link href="/about" className="w-[150px] h-[40px] text-sm font-medium bg-[var(--text-primary)] text-[var(--text-inverse)] rounded-full flex items-center justify-center">
            More About Me
          </Link>
        </div>
      </div>
      <div className="w-full items-center gap-4 mt-16 hidden md:flex">
        <div className="relative w-full">
          <div data-aos="fade" data-aos-delay="200" data-aos-duration="300" className="flex gap-8">
            {socialLinks.map(link => (
              <a
                className={`flex hover:underline text-[var(--text-secondary)] hover:text-[var(--highlight)] items-center gap-2 transition-all duration-300`}
                target="_blank"
                rel="noopener noreferrer"
                href={link.url}
                key={link.name}>
                <span className={`text-lg hover:text-[${link.brandColor}] transition-all duration-300`}>{link.icon}</span>
                <span className={`text-lg hover:text-[${link.brandColor}] transition-all duration-300`}>{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

export default HeroSections
