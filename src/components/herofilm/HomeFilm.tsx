import { useId } from 'react'
import { HeroFilm } from './HeroFilm'

/* Home's film section (#teams), 30 Nov 2026 (James: keep the four-frame picture under the hero and "move this to the
   bottom to the 'Your team ...'"). The heading and line on the left like every section; the film under them; its
   caption for screen readers. Words: content/pages/home.ts (homeFilm). */
export function HomeFilm({ words, id, tone }: { words: { heading: string; line?: string; caption: string }; id?: string; tone?: 'alt' }) {
  const hid = useId()
  return (
    <section className="s-section h-film" id={id} data-tone={tone} aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {words.heading}
          </h2>
          {words.line && <p className="s-bp-line">{words.line}</p>}
        </div>
        <figure className="h-film__fig">
          <HeroFilm label={words.caption} />
          <figcaption className="sr-only">{words.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}
