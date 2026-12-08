import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'

export function useInView() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, visible]
}

// Fades its children in the first time they scroll into view.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const [ref, visible] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Every section shares one grid: a 3-column label rail and a 9-column body.
export function Section({ id, index, label, title, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 border-t border-line ${className}`}>
      <div className="wrap py-20 md:py-28">
        <Reveal as="header" className="grid gap-5 md:grid-cols-12 md:gap-10">
          <p className="meta md:col-span-3 md:pt-3">
            <span className="text-fg">{index}</span>
            <span className="mx-2 text-faint">—</span>
            {label}
          </p>
          <h2 id={`${id}-title`} className="display text-[2.5rem] text-balance md:col-span-9 md:text-6xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-14 md:mt-20">{children}</div>
      </div>
    </section>
  )
}

// A row on the shared grid: label in the rail, content in the body.
export function Row({ label, children, className = '', labelClassName = '' }) {
  return (
    <div className={`grid gap-4 md:grid-cols-12 md:gap-10 ${className}`}>
      <div className={`md:col-span-3 ${labelClassName}`}>{label}</div>
      <div className="min-w-0 md:col-span-9">{children}</div>
    </div>
  )
}

// Renders "text with *italic* words" from the data file.
export function Emphasis({ text }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i} className="whitespace-nowrap">
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    ),
  )
}

export function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timeZone }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 20000)
    return () => clearInterval(id)
  }, [])
  return <time>{time} IST</time>
}
