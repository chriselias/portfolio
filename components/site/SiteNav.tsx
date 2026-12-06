import Link from 'next/link'
import { Container } from './Container'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/writing', label: 'Writing' },
  { href: '/projects', label: 'Projects' },
  { href: '#elsewhere', label: 'Elsewhere' },
]

export function SiteNav() {
  return (
    <header>
      <Container className="flex flex-wrap items-center justify-between gap-4 py-7">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-[-0.01em] text-ink">
          <span className="inline-block size-4 rounded-[5px] bg-accent" />
          Chris Elias
        </Link>
        <nav className="flex flex-wrap items-center gap-6 text-[15px] font-medium" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-ink">
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link href="/experience" className="rounded-full bg-ink px-5 py-2.5 font-semibold text-bg">
            Résumé
          </Link>
        </nav>
      </Container>
    </header>
  )
}
