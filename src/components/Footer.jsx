import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'
import { LocalTime } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap meta flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="hidden md:block">
          {profile.location} · <LocalTime />
        </p>
        <a href="#top" className="group inline-flex items-center gap-1.5 transition-colors hover:text-fg">
          Back to top <ArrowUp className="nudge size-3.5" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
