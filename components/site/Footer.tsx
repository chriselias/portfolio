import { elsewhere } from '@/lib/site'
import { Container } from './Container'

export function Footer() {
  return (
    <footer id="elsewhere" className="border-t border-[#2E2E2E] bg-[#111111] text-white">
      <Container className="pt-16 pb-10 sm:pt-[72px]">
        <div className="flex flex-wrap gap-x-12 gap-y-6">
          <div className="flex-[0_0_100%] text-[13px] font-bold tracking-[0.08em] text-[#BBBBBB] uppercase sm:flex-[0_0_200px]">
            Elsewhere
          </div>
          <div className="flex min-w-0 flex-[1_1_560px] flex-col">
            {elsewhere.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                className={`group flex items-baseline justify-between gap-4 text-[30px] leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-[40px] ${
                  i === 0 ? 'pb-[22px]' : 'border-t border-[#444444] py-[22px]'
                } ${i === elsewhere.length - 1 ? 'pb-0' : ''}`}
              >
                {l.label}{' '}
                <span className="text-accent text-xl transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-3 border-t border-[#444444] pt-6 text-sm text-[#BBBBBB]">
          <span>© Chris Elias</span>
          <span>Everything I publish on Medium and LinkedIn also appears in Writing.</span>
        </div>
      </Container>
    </footer>
  )
}
