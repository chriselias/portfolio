import { describe, expect, it } from 'vitest'
import { parseTopic, seeAllLink, topicHref } from './topics'

describe('parseTopic', () => {
  it('accepts any capitalisation', () => {
    expect(parseTopic('leadership')).toBe('Leadership')
    expect(parseTopic('TECH')).toBe('Tech')
    expect(parseTopic('Projects')).toBe('Projects')
  })
  it('ignores surrounding spaces', () => {
    expect(parseTopic(' tech ')).toBe('Tech')
  })
  it('returns undefined for missing or unknown topics', () => {
    expect(parseTopic(null)).toBeUndefined()
    expect(parseTopic('')).toBeUndefined()
    expect(parseTopic('cooking')).toBeUndefined()
  })
})

it('topicHref links to the filtered Writing page', () => {
  expect(topicHref('Leadership')).toBe('/writing?topic=Leadership')
})

describe('seeAllLink', () => {
  it('points at all writing when no topic is picked', () => {
    expect(seeAllLink(undefined)).toEqual({ href: '/writing', label: 'All writing →' })
  })
  it('points at the topic when one is picked', () => {
    expect(seeAllLink('Leadership')).toEqual({
      href: '/writing?topic=Leadership',
      label: 'All Leadership posts →',
    })
  })
})
