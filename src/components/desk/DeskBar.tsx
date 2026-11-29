import { Link, useLocation } from 'react-router-dom'
import { deskBarStart } from '../../content/deskPaths'
import { deskUi as ui } from '../../content/desks/ui'
import { Lockup } from '../Logo'
import { ThemeToggle } from '../ThemeToggle'
import './DeskBar.css'

/* The bar on the desk pages (/for/*, 29 Nov 2026; PLAN.md decision 3, Seun's yes): a reader who arrives from an email
   is ready to act, so the full menu gives way to the logo, the theme switch and one button to the form. The footer
   on these pages is one line (DeskFoot). */
export function DeskBar() {
  const { pathname } = useLocation()
  const start = deskBarStart[pathname.replace(/\/$/, '')] ?? ui.bar.start
  return (
    <header className="d-bar">
      <div className="d-bar__in">
        <Link to="/" className="d-bar__home" aria-label={ui.bar.home}>
          <Lockup height={20} />
        </Link>
        <div className="d-bar__end">
          <ThemeToggle />
          <a className="ob-btn ob-btn--sm d-bar__btn" href="#start">
            <span className="ob-btn-label">{start}</span>
          </a>
        </div>
      </div>
    </header>
  )
}

export function DeskFoot() {
  return (
    <footer className="d-foot">
      <div className="d-foot__in">
        <span className="d-foot__brand">
          <Lockup height={16} />
        </span>
        <nav aria-label={ui.foot.label}>
          <ul>
            {ui.foot.links.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
