import { MetadataRoute } from 'next'
import { projects } from '@data/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://iamhussain.dev/',
      lastModified: new Date(),
    },
    {
      url: 'https://iamhussain.dev/about',
      lastModified: new Date(),
    },
    {
      url: 'https://iamhussain.dev/projects',
      lastModified: new Date(),
    },
    {
      url: 'https://iamhussain.dev/contact',
      lastModified: new Date(),
    },
    ...projects.map(project => ({
      url: `https://iamhussain.dev/projects/${project.slug}`,
      lastModified: new Date(),
    })),
  ]
}
