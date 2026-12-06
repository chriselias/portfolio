const long = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})
const short = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short' })

/** Format a YYYY-MM-DD date as the written day, independent of the machine's time zone. */
export function formatDate(date: string, style: 'long' | 'short' = 'long'): string {
  const d = new Date(`${date}T00:00:00Z`)
  return (style === 'long' ? long : short).format(d)
}
