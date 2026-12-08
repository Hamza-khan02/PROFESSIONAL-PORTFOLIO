import { certifications, education, experience } from '../data/portfolio'
import { Reveal, Row, Section } from './ui'

function SubHead({ children }) {
  return <h3 className="meta border-b border-line pb-3 text-fg">{children}</h3>
}

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Where I've worked and studied.">
      <div className="space-y-20">
        {/* Work */}
        <div>
          <SubHead>Work</SubHead>
          <ol>
            {experience.map((job) => (
              <Reveal as="li" key={job.company + job.period} className="border-b border-line py-10">
                <Row
                  label={
                    <div>
                      <p className="meta text-fg">{job.period}</p>
                      <p className="mt-2 text-[15px] text-muted">{job.location}</p>
                    </div>
                  }
                >
                  <h4 className="text-2xl font-medium tracking-tight">
                    {job.role}
                    <span className="text-muted"> · {job.company}</span>
                  </h4>
                  <ul className="mt-6 max-w-[64ch] space-y-3 text-muted">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-4 leading-relaxed">
                        <span className="mt-[0.8em] h-px w-4 shrink-0 bg-line-strong" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-mono text-[13px] text-muted">{job.tech.join(' · ')}</p>
                </Row>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Education */}
        <div>
          <SubHead>Education</SubHead>
          <ol>
            {education.map((e) => (
              <Reveal as="li" key={e.school} className="border-b border-line py-7">
                <Row label={<p className="meta text-fg">{e.period}</p>}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="text-xl font-medium tracking-tight">{e.school}</h4>
                    {e.score && <p className="font-mono text-[13px] text-fg">{e.score}</p>}
                  </div>
                  <p className="mt-1 text-muted">
                    {e.degree} · {e.location}
                  </p>
                </Row>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Certifications */}
        <div>
          <SubHead>Certifications</SubHead>
          <Reveal as="ul">
            {certifications.map((c) => (
              <li key={c.title} className="border-b border-line py-5">
                <Row label={<p className="meta">{c.issuer}</p>}>
                  <p className="text-[17px]">{c.title}</p>
                </Row>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
