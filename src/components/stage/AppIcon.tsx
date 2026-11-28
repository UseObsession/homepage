import { appFull, appIcons, appNames, type AppId } from '../../content/stage'
import './AppIcon.css'

/* An app's icon on a tile (29 Nov 2026, Seun: "use real logos ... for realism and real brands ... that's the premium
   bar"): the real tool's own icon, unaltered and in full colour, on warm paper in both themes (public/apps/, from
   Brand/Partner logos and PilotX/branding/integration-logos), or a drawn one for the terminal, browser, phone and messages.
   Decorative: the app's name is always in the words beside it. */
export function AppIcon({ app, size = 18 }: { app: AppId; size?: number }) {
  const src = appIcons[app]
  const style = { ['--app-size' as string]: `${size}px`, ...(src ? { ['--app' as string]: `url("${src}")` } : {}) }
  if (src) return <span className={'app-ic' + (appFull.includes(app) ? ' app-ic--full' : '')} style={style} aria-hidden="true" />
  return (
    <span className="app-ic app-ic--drawn" style={style} aria-hidden="true">
      <svg viewBox="0 0 16 16" focusable="false">
        {app === 'terminal' && (
          <>
            <path d="M4 5.5 6.5 8 4 10.5" />
            <path d="M8 11h4" />
          </>
        )}
        {app === 'browser' && (
          <>
            <circle cx="8" cy="8" r="5" />
            <path d="M3 8h10M8 3c1.6 1.4 2.4 3.1 2.4 5S9.6 11.6 8 13M8 3C6.4 4.4 5.6 6.1 5.6 8s.8 3.6 2.4 5" />
          </>
        )}
        {app === 'phone' && <path d="M5.2 3.5h1.5l.9 2.3-1.1.8a6.5 6.5 0 0 0 2.9 2.9l.8-1.1 2.3.9v1.5c0 .7-.6 1.2-1.3 1.2A8.3 8.3 0 0 1 4 4.8c0-.7.5-1.3 1.2-1.3Z" />}
        {app === 'messages' && <path d="M8 3.5c2.8 0 5 1.8 5 4s-2.2 4-5 4c-.6 0-1.2-.1-1.7-.2L3.6 12.6l.7-2.2C3.5 9.6 3 8.6 3 7.5c0-2.2 2.2-4 5-4Z" />}
      </svg>
    </span>
  )
}

/* The app a name refers to ("Slack", "Google Sheets"), when it's one of ours. */
const byName = Object.fromEntries(Object.entries(appNames).map(([id, name]) => [name.toLowerCase(), id as AppId]))
export const appByName = (name: string): AppId | undefined => byName[name.trim().toLowerCase()]
