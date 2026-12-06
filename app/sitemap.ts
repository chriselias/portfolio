import type { MetadataRoute } from 'next'
import { getArticles, getProjects } from '@/lib/content'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/writing', '/projects', '/experience'].map((p) => ({
    url: `${site.url}${p}`,
  }))
  const posts = getArticles().map((a) => ({
    url: `${site.url}/writing/${a.slug}`,
    lastModified: a.date,
  }))
  const projects = getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}` }))
  return [...pages, ...posts, ...projects]
}
