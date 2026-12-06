import { Children, isValidElement } from 'react'
import { SectionRow } from '@/components/site/SectionRow'
import { ResultFigures } from './ResultFigures'
import type { ProjectMeta } from '@/lib/content/schema'

/** Marker used for `##` headings in project write-ups; ProjectSections splits on it. */
export function SectionHeading({ children }: { children?: React.ReactNode }) {
  return <>{children}</>
}

type Group = { label: React.ReactNode; key: string; nodes: React.ReactNode[] }

/**
 * MDX `wrapper` for project pages: every `##` heading becomes the label of a SectionRow,
 * matching the label-column layout of the Project board. Results figures are placed in
 * the "Results" section, or appended as one if the write-up has none.
 */
export function makeProjectSections(results: ProjectMeta['results']) {
  return function ProjectSections({ children }: { children?: React.ReactNode }) {
    const groups: Group[] = []
    for (const child of Children.toArray(children)) {
      if (isValidElement<{ children?: React.ReactNode }>(child) && child.type === SectionHeading) {
        const text = Children.toArray(child.props.children).join('')
        groups.push({ label: child.props.children, key: text || `s${groups.length}`, nodes: [] })
      } else {
        if (groups.length === 0) groups.push({ label: 'Overview', key: 'overview', nodes: [] })
        groups[groups.length - 1].nodes.push(child)
      }
    }
    const resultsGroup = groups.find((g) => g.key.toLowerCase() === 'results')
    if (results.length > 0) {
      if (resultsGroup) resultsGroup.nodes.unshift(<ResultFigures key="figures" results={results} />)
      else groups.push({ label: 'Results', key: 'results', nodes: [<ResultFigures key="figures" results={results} />] })
    }
    return (
      <>
        {groups.map((g) => (
          <SectionRow key={g.key} label={g.label} className="py-16">
            <div className="max-w-[700px] [&>*:first-child]:mt-0">{g.nodes}</div>
          </SectionRow>
        ))}
      </>
    )
  }
}
