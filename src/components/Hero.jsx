import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { education, experience, headline, intro, profile } from '../data/portfolio'
import { Emphasis, LocalTime, Reveal } from './ui'

export default function Hero() {
  const job = experience[0]
  const degree = education[0]
  const facts = [
    { label: 'Currently', value: `${job.role}, ${job.company.replace(' Technologies LLP', '')}` },
    { label: 'Focus', value: 'Web platforms, AI tools, automation' },
    { label: 'Education', value: `B.Tech CSE, ${degree.score}` },
  ]

  return (
    <section id="top" className="pt-24 md:pt-28">
      <div className="wrap">
        {/* Masthead line */}
        <Reveal className="meta flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
          <span>{profile.role}</span>
          <span>
            {profile.location} · <LocalTime />
          </span>
        </Reveal>

        <div className="grid gap-12 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8 lg:pr-6">
            <Reveal delay={60}>
              <p className="inline-flex items-center gap-2.5 text-sm text-muted">
                <span className="status-dot size-2 rounded-full bg-ok" aria-hidden="true" />
                {profile.status}
              </p>
            </Reveal>

            <Reveal delay={120}>
              <h1 className="display mt-7 text-[2.8rem] text-balance sm:text-6xl lg:text-[4.75rem]">
                <Emphasis text={headline} />
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-8 max-w-[54ch] text-lg leading-relaxed text-muted">{intro}</p>
            </Reveal>

            <Reveal delay={260} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                See selected work
                <ArrowDown className="nudge nudge-down size-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="group link inline-flex items-center gap-1 text-sm font-medium">
                Résumé
                <ArrowUpRight className="nudge size-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} className="link text-sm font-medium">
                {profile.email}
              </a>
            </Reveal>
          </div>

          <Reveal as="figure" delay={180} className="lg:col-span-4 lg:pt-2">
            <div className="relative max-w-sm overflow-hidden rounded-[3px] border border-line bg-surface lg:max-w-none">
              <picture>
                <source srcSet={profile.photo.webp} type="image/webp" />
                <img
                  src={profile.photo.jpg}
                  alt={profile.photo.alt}
                  width="960"
                  height="1200"
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover"
                />
              </picture>
            </div>
            <figcaption className="meta mt-3 flex max-w-sm justify-between lg:max-w-none">
              <span>{profile.name}</span>
              <span>{profile.location.split(',')[0]}</span>
            </figcaption>
          </Reveal>
        </div>

        {/* Facts strip */}
        <Reveal as="dl" delay={120} className="mt-16 grid border-t border-line sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="border-b border-line py-5 sm:pr-8 lg:border-b-0">
              <dt className="meta">{f.label}</dt>
              <dd className="mt-2 text-[15px]">{f.value}</dd>
            </div>
          ))}
          <div className="border-b border-line py-5 lg:border-b-0">
            <dt className="meta">Elsewhere</dt>
            <dd className="mt-2 flex gap-5 text-[15px]">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="group link inline-flex items-center gap-0.5">
                GitHub <ArrowUpRight className="nudge size-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="group link inline-flex items-center gap-0.5">
                LinkedIn <ArrowUpRight className="nudge size-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
