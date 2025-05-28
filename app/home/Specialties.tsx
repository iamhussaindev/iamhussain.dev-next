import Marquee from 'react-fast-marquee'
import { IconSparkles } from '@tabler/icons-react'
import { Section } from '@components/ui/molecules/Section'
const Specialties = () => {
  const specialties = ['Websites', 'Mobile Apps', 'UI/UX Design', 'Backend Development', 'Artificial Intelligence', 'Powerful Admin']

  return (
    <Section>
      <div className="flex flex-col gap-4 w-full">
        <div className="h-[1px] w-full bg-[var(--bg-700)]" />
        <div className="flex flex-wrap gap-4 py-8">
          <div className="overflow-hidden relative">
            <div className="pointer-events-none absolute z-10 inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[var(--bg-900)]"></div>
            <div className="pointer-events-none absolute z-10 inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[var(--bg-900)]"></div>
            <Marquee autoFill className="gap-4 flex" speed={60}>
              {[...specialties].map(specialty => (
                <div key={specialty} className="text-6xl gap-4 ml-12 flex items-center justify-center font-medium font-clash-display text-[var(--text-primary)]/60">
                  <IconSparkles className="h-8 w-8" />
                  <span className="text-[2rem] md:text-[3rem] gap-4 ml-12 flex items-center justify-center font-medium font-clash-display text-[var(--text-primary)]/60">{specialty}</span>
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

export default Specialties
