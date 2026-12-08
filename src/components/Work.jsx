import { ArrowUpRight, Lock } from 'lucide-react'
import { featuredProjects, moreProjects, profile } from '../data/portfolio'
import { Reveal, Row, Section } from './ui'

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group link inline-flex items-center gap-1 text-sm font-medium">
      {children}
      <ArrowUpRight className="nudge size-4" strokeWidth={1.75} aria-hidden="true" />
    </a>
  )
}

function Featured({ project, index }) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <Reveal as="li" className="border-t border-line py-12 first:border-t-0 first:pt-0 md:py-16">
      <Row
        label={
          <div className="md:sticky md:top-24">
            <p className="meta">
              <span className="text-fg">{num}</span>
              <span className="mx-2 text-faint">/</span>
              {project.period}
            </p>
            <p className="mt-3 text-[15px] text-muted">{project.kind}</p>
            <ul className="mt-6 hidden space-y-1.5 font-mono text-[13px] text-muted md:block" aria-label="Built with">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        }
      >
        <article aria-labelledby={`p-${index}`}>
          <h3 id={`p-${index}`} className="display flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[2.5rem] md:text-[3.25rem]">
            {project.title}
            {project.inProgress && (
              <span className="meta rounded-full border border-line-strong px-2.5 py-1 align-middle text-[0.68rem]">
                In progress
              </span>
            )}
          </h3>
          <p className="mt-5 max-w-[62ch] text-lg leading-relaxed">{project.summary}</p>

          <ul className="mt-7 max-w-[62ch] space-y-3 text-muted">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-4 leading-relaxed">
                <span className="mt-[0.8em] h-px w-4 shrink-0 bg-line-strong" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <p className="mt-7 font-mono text-[13px] text-muted md:hidden">{project.tech.join(' · ')}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            {project.links.github && <ExternalLink href={project.links.github}>Source code</ExternalLink>}
            {project.links.live && <ExternalLink href={project.links.live}>Live site</ExternalLink>}
            {project.private && (
              <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                <Lock className="size-3.5" strokeWidth={1.75} aria-hidden="true" /> Private repository, happy to walk through it
              </span>
            )}
          </div>
        </article>
      </Row>
    </Reveal>
  )
}

function IndexRow({ project }) {
  const primary = project.links.github ?? project.links.live
  return (
    <li className="group relative border-b border-line transition-colors hover:bg-hover">
      <div className="grid gap-x-8 gap-y-2 px-1 py-5 md:grid-cols-12 md:items-baseline md:px-3">
        <h4 className="flex items-center justify-between gap-3 font-medium md:col-span-3">
          <a href={primary} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </a>
          <ArrowUpRight className="nudge size-4 shrink-0 text-muted md:hidden" strokeWidth={1.75} aria-hidden="true" />
        </h4>
        <p className="text-[15px] leading-relaxed text-muted md:col-span-5">
          {project.summary}
          {project.links.github && project.links.live && (
            <>
              {' '}
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="link relative z-10 whitespace-nowrap text-fg"
              >
                Live demo
              </a>
            </>
          )}
        </p>
        <p className="flex flex-wrap gap-x-2 gap-y-0.5 font-mono text-[12.5px] text-muted md:col-span-3">
          {project.tech.map((t, i) => (
            <span key={t} className="whitespace-nowrap">
              {t}
              {i < project.tech.length - 1 && <span className="ml-2 text-faint">·</span>}
            </span>
          ))}
        </p>
        <span className="hidden justify-end text-muted md:col-span-1 md:flex">
          {project.private && <Lock className="mr-2 size-3.5 self-center" strokeWidth={1.75} aria-label="Private repository" />}
          <ArrowUpRight className="nudge size-4 group-hover:text-fg" strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>
    </li>
  )
}

export default function Work() {
  return (
    <Section id="work" index="01" label="Selected work" title="A few things I've designed, built and shipped.">
      <ol>
        {featuredProjects.map((p, i) => (
          <Featured key={p.title} project={p} index={i} />
        ))}
      </ol>

      <Reveal className="mt-10 border-t border-line pt-14 md:mt-16">
        <Row
          label={
            <div>
              <p className="meta">More projects</p>
              <p className="mt-3 max-w-[22ch] text-[15px] text-muted">AI pipelines, developer tools and web apps.</p>
            </div>
          }
        >
          <div className="meta hidden grid-cols-12 gap-x-8 border-b border-line px-3 pb-3 md:grid">
            <span className="col-span-3">Project</span>
            <span className="col-span-5">About</span>
            <span className="col-span-4">Stack</span>
          </div>
          <ul className="border-t border-line md:border-t-0">
            {moreProjects.map((p) => (
              <IndexRow key={p.title} project={p} />
            ))}
          </ul>
          <p className="mt-8">
            <ExternalLink href={profile.socials.github}>All repositories on GitHub</ExternalLink>
          </p>
        </Row>
      </Reveal>
    </Section>
  )
}
