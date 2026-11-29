import { Link } from 'react-router-dom'
import { catalog, type CatalogRecipe } from '../../content/catalog'
import type { RecipeGroup, RecipeId } from '../../content/types'
import './RecipeGrid.css'

/* A numeral never ends a line apart from its word ("0 reminders", "48 hours"). */
const tie = (s: string) => s.replace(/(\d) /g, '$1\u00a0')

/* Every recipe's own name, line and address, read from src/content/recipes/*.ts (content/catalog.ts), so a name or a
   line is only ever written once. */
const RECIPES = Object.fromEntries(catalog.recipes.map((r) => [r.id, r])) as Record<RecipeId, CatalogRecipe>

/* The seven types of blueprints, in the order every page shows them (content/nav JOBS). */
const JOBS: RecipeGroup[] = ['Win every lead', 'Chase until it’s done', 'Answer every customer', 'Work behind logins', 'Watch the market', 'Buy, book and order', 'Build agent products', 'Test sign-up and agents', 'Train and test agents']

type Props = {
  heading: string
  /* The recipes this page shows, in its own order; each lands under its job. */
  ids: RecipeId[]
  /* Optional: 1 line under each job's name (the /recipes index passes site.ts recipesPage.groups). */
  lines?: Partial<Record<RecipeGroup, string>>
  id?: string
  className?: string
  /* Its ground (styles/tones.css): the alternate ground by default; a page whose rhythm puts it between 2 alternate
     grounds (Home) sets it on the page's own ground with "base". */
  tone?: 'alt' | 'base'
}

/* Recipes (docs/REBUILD.md, story beat 7): grouped by the job they do. Each recipe is a quiet link row, its name and
   its 1 line, opening /recipes/SLUG. No boxes: the hover layer and the arrow say it's a link. */
export function RecipeGrid({ heading, ids, lines, id = 'recipes', className = '', tone = 'alt' }: Props) {
  const groups = JOBS.map((job) => ({ job, items: ids.map((i) => RECIPES[i]).filter((r) => r && r.group === job) })).filter(
    (g) => g.items.length > 0,
  )

  return (
    <section className={`s-section s-recipes ${className}`} data-tone={tone === 'alt' ? 'alt' : undefined} id={id} aria-labelledby={`${id}-h`}>
      <div className="s-wrap">
        <div className="s-head s-head--wide">
          <h2 className="ob-type-h2" id={`${id}-h`}>
            {tie(heading)}
          </h2>
        </div>

        <div className="s-recipes__jobs">
          {groups.map((g, gi) => (
            <div className="s-recipes__job" key={g.job}>
              <div className="s-recipes__job-head">
                <h3 className="s-recipes__job-name" id={`${id}-j${gi}`}>
                  {g.job}
                </h3>
                {lines?.[g.job] && <p className="s-recipes__job-line">{lines[g.job]}</p>}
              </div>
              <ul className="s-recipes__list" aria-labelledby={`${id}-j${gi}`}>
                {g.items.map((r) => (
                  <li key={r.id}>
                    <Link className="s-recipes__item" to={`/blueprints/${r.slug}`}>
                      <span className="s-recipes__name">
                        {r.name}
                        <svg className="s-recipes__arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </span>
                      <span className="s-recipes__line">{r.line}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
