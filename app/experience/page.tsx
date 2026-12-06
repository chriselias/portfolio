import type { Metadata } from 'next'
import { RoleRow } from '@/components/experience/RoleRow'
import { Container } from '@/components/site/Container'
import { SectionLabel, SectionRow } from '@/components/site/SectionRow'
import { experience } from '@/content/experience'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Roles, skills and education of Chris Elias.',
}

export default function ExperiencePage() {
  const { headline, resumePdf, roles, skills, education, openToWork } = experience
  return (
    <>
      <Container className="pt-16 pb-16">
        <SectionLabel>Experience</SectionLabel>
        <h1 className="mt-5 max-w-[900px] text-[46px] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[72px] sm:leading-none">
          {headline.years} years building software and{' '}
          <span className="rounded-[10px] bg-accent px-3 text-[#111111]">leading</span> teams.
        </h1>
        <p className="mt-6 max-w-[660px] text-[21px] text-body">{headline.blurb}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          {resumePdf && (
            <a href={resumePdf} className="rounded-full bg-ink px-7 py-[15px] font-semibold text-bg">
              Download résumé (PDF)
            </a>
          )}
          <a
            href={site.social.linkedin}
            className="rounded-full border-2 border-ink px-[26px] py-[13px] font-semibold text-ink"
          >
            View LinkedIn ↗
          </a>
        </div>
      </Container>

      <SectionRow label="Roles" className="py-16">
        <div className="-mt-9 flex flex-col">
          {roles.map((r, i) => (
            <RoleRow key={`${r.company}-${r.title}-${i}`} role={r} />
          ))}
        </div>
      </SectionRow>

      <SectionRow label="Skills" className="py-16">
        <div className="-mt-[22px] flex flex-col">
          {skills.map((s) => (
            <div key={s.group} className="flex flex-wrap items-baseline gap-x-8 gap-y-2.5 border-t border-line py-[22px]">
              <div className="flex-[0_0_160px] font-semibold">{s.group}</div>
              <div className="flex flex-[1_1_320px] flex-wrap gap-2">
                {s.items.map((item, i) => (
                  <span key={i} className="rounded-full border-[1.5px] border-muted px-3.5 py-0.5 text-sm font-medium text-ink">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionRow>

      <SectionRow label="Education" className="py-16">
        {education.map((e) => (
          <div key={e.title} className="mb-4 last:mb-0">
            <div className="text-xl font-semibold tracking-[-0.01em]">{e.title}</div>
            <div className="mt-1 text-muted">{e.year}</div>
          </div>
        ))}
      </SectionRow>

      {openToWork && (
        <div className="border-t-[1.5px] border-line">
          <Container className="flex flex-wrap items-center justify-between gap-5 pt-14 pb-[72px]">
            <div className="flex items-center gap-3 text-[28px] font-bold tracking-[-0.02em]">
              <span className="inline-block size-3.5 rounded-full border-[1.5px] border-ink bg-accent" />
              Open to new opportunities
            </div>
            <a href={`mailto:${site.email}`} className="rounded-full bg-ink px-7 py-[15px] font-semibold text-bg">
              Email me ↗
            </a>
          </Container>
        </div>
      )}
    </>
  )
}
