import { cn } from '@lib/utils'
import { IconDownload, IconMessage2Bolt } from '@tabler/icons-react'
import Link from 'next/link'
import { Section } from '@components/ui/molecules/Section'

const AboutSectionHero = () => {
  return (
    <Section>
      <div className="flex flex-col md:flex-row max-w-7xl gap-20">
        <div className="w-full md:w-1/3 p-0 md:p-6 rounded-2xl relative">
          <img loading="lazy" src="/images/hussain.JPG" className="rounded-2xl md:rounded-full border-3 border-white hover:scale-105 z-10 relative transition-all duration-300" alt="Hussain" />
          <div className={cn('absolute inset-0 z-0', '[background-size:20px_20px]', '[background-image:radial-gradient(var(--bg-600)_1px,transparent_1px)]')} />
        </div>
        <div className="w-full md:w-2/3">
          <div>
            <h1 className="text-primary text-lg">
              iamhussain
              <span className="text-[var(--highlight)]">.dev</span>
            </h1>
          </div>
          <h1 className="text-4xl md:text-5xl leading-10 md:leading-14 text-balance mt-4 font-bold max-w-6xl">
            I turn ideas into <span className="text-highlight-primary">powerful apps</span> that work beautifully.
          </h1>
          <p className="text-lg max-w-4xl mt-8">
            I partner with visionary teams and founders worldwide to engineer high-performance digital products, blending code, creativity, and business intent into websites and apps that don’t just
            look good, but deliver measurable impact.
          </p>
          <div className="flex items-center gap-4 mt-8 justify-center md:justify-start">
            <Link
              href="https://wa.me/9924330642"
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer flex items-center gap-2 transition-all duration-200 hover:bg-[var(--highlight)] hover:text-[var(--text-primary)] text-[var(--text-inverse)] bg-[var(--text-primary)] text-sm md:text-base md:px-8 md:py-2 px-4 py-2 rounded-full">
              <IconMessage2Bolt className="w-4 h-4" /> Chat with Me
            </Link>
            <Link
              href="https://docs.google.com/document/d/1x7Euvlnr2MxsmivOjMMj05FE2p2PJroFzkdPl_J7Ra8/edit?usp=sharing"
              target="_blank"
              className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:text-[var(--highlight)] text-[var(--text-primary)] bg-[var(--text-inverse)] text-sm md:text-base md:px-8 md:py-2 px-4 py-2 rounded-full">
              <IconDownload className="w-4 h-4" /> Download CV
            </Link>
          </div>
        </div>
      </div>
      <div className="container w-full flex flex-col items-center justify-center"></div>
    </Section>
  )
}

export default AboutSectionHero
