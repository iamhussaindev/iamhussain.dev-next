'use client'

import { Section } from '@components/ui/molecules/Section'
import { getProjectBySlug, projects } from '@data/projects'
import { IconArrowBack, IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { useMemo } from 'react'
import Page from '@components/ui/templates/Page'
import Link from 'next/link'

const ProjectDetail = ({ slug }: { slug: string }) => {
  const project = getProjectBySlug(slug)

  const next = useMemo(() => {
    const index = projects.findIndex(p => p.slug === slug)
    if (index === -1) return null
    return projects[index + 1]
  }, [slug])

  const prev = useMemo(() => {
    const index = projects.findIndex(p => p.slug === slug)
    if (index === -1) return null
    return projects[index - 1]
  }, [slug])

  if (!project) {
    return (
      <Page>
        <div>Project not found</div>
      </Page>
    )
  }
  return (
    <Section className="px-8 py-10 max-w-7xl mx-auto w-full">
      <div className="flex flex-col gap-2">
        <div className="flex">
          <Link href="/projects" className="flex cursor-pointer items-center gap-2">
            <IconArrowBack />
            <span>Back to projects</span>
          </Link>
          <div></div>
        </div>
        <div
          style={{
            background: !project.headerImage ? project.color : 'transparent',
          }}
          className="mt-4 bg-[var(--bg-700)] h-[200px] w-full relative rounded-2xl overflow-hidden flex items-center justify-center">
          {project.headerImage && <img src={project.headerImage} alt={project.title} className="w-full h-full object-cover absolute top-0 left-0" />}
          {!project.headerImage && (
            <div className="w-full h-[300px] flex items-center justify-center">
              <h1 className="text-8xl text-white font-bold">{project.title}</h1>
            </div>
          )}
        </div>
        <div className="mt-8">
          <div className="flex flex-col gap-8">
            <div className="flex w-full">
              <h1 className="text-4xl font-bold">{project.title}</h1>
            </div>
            {project.techStack && (
              <div className="flex gap-x-4 gap-y-4 flex-wrap max-w-5xl">
                {project.techStack?.map(d => (
                  <div key={d} className="bg-[var(--bg-700)] text-sm px-4 py-1 rounded-lg">
                    {d}
                  </div>
                ))}
              </div>
            )}
            {project.content && (
              <div className="flex mt-2">
                <p>{project.content}</p>
              </div>
            )}
            <div className="flex flex-col gap-2 max-w-5xl text-secondary">
              <div>
                <strong>My Role: </strong>
                <span>Full Stack Developer</span>
              </div>
              <div>
                <strong>Client: </strong>
                <span>{project.client}</span>
              </div>
              <div>
                <strong>Duration: </strong>
                <span>{project.duration}</span>
              </div>
            </div>

            {project.about && (
              <div>
                <h2 className="text-3xl font-bold mt-8 mb-4 tracking-wide">About this project</h2>
                <ul>{project.about()}</ul>
              </div>
            )}

            {project.screenshots && (
              <div className="mt-8">
                <h2 className="text-3xl font-bold mb-4">Screenshots</h2>
                <div
                  style={{
                    ...(project.screenShotColumn
                      ? {
                          gridTemplateColumns: `repeat(${project.screenShotColumn}, 1fr)`,
                        }
                      : {}),
                  }}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-8 space-y-8`}>
                  {project.screenshots?.map(screenshot => (
                    <div key={screenshot} className="relative">
                      <img
                        src={screenshot}
                        alt={project.title}
                        className="w-full h-fit overflow-hidden shadow-lg shadow-black/2  opacity-99 hover:opacity-100 transition-all duration-300 object-cover cursor-pointer rounded-xl border border-[var(--bg-700)]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2 w-full mt-12">
              {prev ? (
                <Link href={`/projects/${prev.slug}`} className="flex items-center justify-start gap-2 w-full">
                  <IconArrowLeft />
                  <span>Previous</span>
                </Link>
              ) : (
                <div className="flex-1" />
              )}

              {next ? (
                <Link href={`/projects/${next.slug}`} className="flex items-center justify-end gap-2 w-full">
                  <span>Next</span>
                  <IconArrowRight />
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default ProjectDetail
