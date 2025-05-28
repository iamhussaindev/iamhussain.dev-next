import { Section } from '@components/ui/molecules/Section'
import Title from '@components/ui/atoms/Title'
import Subtitle from '@components/ui/atoms/Subtitle'
import { getHighlightProjects, projects } from '@data/projects'
import Link from 'next/link'

const ProjectsHighLight = ({ allProjects }: { allProjects?: boolean }) => {
  return (
    <Section>
      <div className="flex flex-col gap-2">
        <Subtitle>MY WORK</Subtitle>
        <Title>{allProjects ? 'Curated Excellence in Full-Stack Innovation' : 'Selected Projects'}</Title>
        {allProjects ? (
          <p className="text-md mt-0 text-[var(--text-secondary)]">
            Here are some of my projects showcasing my skills and expertise, I&apos;ve been working for a product company for 3 years which is D3 App & D3 Dashboard
          </p>
        ) : (
          <p className="text-md mt-0 text-[var(--text-secondary)]">Here are some of my projects showcasing my skills and expertise.</p>
        )}
      </div>

      <div className={`mt-8 md:mt-16 ${allProjects ? 'columns-1 md:columns-2 lg:columns-2 gap-16 space-y-16' : 'grid grid-cols-1 md:grid-cols-2 md:gap-y-16 md:gap-x-16'}`}>
        {(allProjects ? projects : getHighlightProjects()).map((project, index) => (
          <Link
            href={`/projects/${project.slug}`}
            key={index}
            data-aos="fade-up"
            data-aos-once="true"
            data-aos-delay={index * 100}
            className="cursor-pointer break-inside-avoid flex flex-col flex-wrap gap-4 mb-16">
            <div className={`rounded-2xl w-full  border border-[var(--bg-700)] flex flex-col gap-4 justify-center overflow-hidden group`}>
              <div className="flex gap-4 items-center justify-evenly">
                <img loading="lazy" alt={project.title} className="object-contain h-full w-full rounded-xl group-hover:scale-103 scale-101 transition-all duration-300" src={project.images?.[0]} />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-lg font-semibold">{project.title}</p>
              <p className="text-sm text-[var(--text-secondary)]">{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
      {!allProjects && (
        <div className="flex flex-col items-center justify-center gap-2 w-full mt-2 md:mt-16">
          <Link href="/projects" className="w-[200px] h-[40px] font-medium bg-[var(--text-primary)] text-[var(--text-inverse)] rounded-full flex items-center justify-center">
            View All Projects
          </Link>
          <p className="text-sm text-[var(--text-secondary)]">Explore all of my projects and get in touch to learn more.</p>
        </div>
      )}
    </Section>
  )
}

export default ProjectsHighLight
