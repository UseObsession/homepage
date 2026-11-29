import { desk as agencies } from './agencies'
import { desk as insurance } from './insurance-operations'
import { desk as productTeams } from './product-teams'
import { desk as recruiting } from './recruiting'
import { desk as revenueTeams } from './revenue-teams'
import { desk as support } from './support-operations'
import { desk as talent } from './talent-acquisition'
import { desk as salesTeams } from './sales-teams'
import type { DeskPage } from './types'

/* The desk pages (/for/SLUG, 29 Nov 2026): one landing page for each buyer type in the $20,000 campaign, in the plan's
   order (P1 to P6). pages/Desk.tsx draws them; App.tsx routes each `meta.path` to it (content/deskPaths.ts), and
   meta.ts, the sitemap and llms.txt read `desks`. */
export type { DeskPage } from './types'

export const desks: DeskPage[] = [support, recruiting, talent, agencies, productTeams, revenueTeams, insurance, salesTeams]

export const deskAt = (path: string): DeskPage | undefined => desks.find((d) => d.meta.path === path)
