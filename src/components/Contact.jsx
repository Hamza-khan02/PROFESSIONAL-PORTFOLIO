import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Reveal } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const channels = [
    { label: 'LinkedIn', value: 'hamza-ayub-khan', href: profile.socials.linkedin, external: true },
    { label: 'GitHub', value: 'Hamza-khan02', href: profile.socials.github, external: true },
    { label: 'Résumé', value: 'PDF, 1 page', href: profile.resume, external: true },
    profile.phone && { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}` },
  ].filter(Boolean)

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 border-t border-line">
      <div className="wrap py-20 md:py-32">
        <Reveal>
          <p className="meta">
            <span className="text-fg">04</span>
            <span className="mx-2 text-faint">—</span>
            Contact
          </p>
          <h2 id="contact-title" className="display mt-8 text-[3.4rem] sm:text-7xl lg:text-[8.5rem]">
            Let&apos;s work <em>together</em>.
          </h2>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">
            I&apos;m open to Software Developer roles and interesting projects. Email is the best way to reach me.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2.5 text-[1.12rem] font-medium tracking-tight [overflow-wrap:anywhere] underline decoration-line-strong decoration-1 underline-offset-[0.2em] transition-colors hover:text-accent hover:decoration-current sm:text-4xl"
          >
            {profile.email}
            <ArrowUpRight className="nudge size-6 shrink-0 sm:size-8" strokeWidth={1.5} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-fg"
          >
            {copied ? (
              <>
                <Check className="size-4 text-ok" strokeWidth={2} aria-hidden="true" /> Copied
              </>
            ) : (
              <>
                <Copy className="size-4" strokeWidth={1.75} aria-hidden="true" /> Copy
              </>
            )}
          </button>
        </Reveal>

        <Reveal as="ul" delay={160} className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.label} className="border-b border-line lg:border-b-0">
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="group flex items-start justify-between gap-4 py-5 pr-4 transition-colors hover:text-accent"
              >
                <span>
                  <span className="meta block">{c.label}</span>
                  <span className="mt-2 block text-[15px]">{c.value}</span>
                </span>
                <ArrowUpRight className="nudge mt-0.5 size-4 shrink-0 text-muted group-hover:text-accent" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
