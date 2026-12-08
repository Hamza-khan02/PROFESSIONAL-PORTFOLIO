import { about, skills } from '../data/portfolio'
import { Reveal, Row, Section } from './ui'

export default function About() {
  return (
    <Section id="about" index="03" label="About" title={about.lead}>
      <Row label={<p className="meta">Background</p>}>
        <Reveal className="max-w-[64ch] space-y-6 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((t) => (
            <p key={t.slice(0, 24)}>{t}</p>
          ))}
        </Reveal>
      </Row>

      <Row label={<p className="meta">Toolkit</p>} className="mt-20 border-t border-line pt-10">
        <Reveal as="dl" className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.title}>
              <dt className="text-[15px] font-medium">{group.title}</dt>
              <dd className="mt-3">
                <ul className="space-y-1.5 text-[15px] text-muted">
                  {group.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </Reveal>
      </Row>
    </Section>
  )
}
