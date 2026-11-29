/* The desk pages' addresses (29 Nov 2026), with nothing else imported, so the router can send each to pages/Desk.tsx
   and the layout can give them the landing bar without carrying the desks' words. The words are content/desks/. */
export const deskPathList = ['/for/support-operations', '/for/recruiting', '/for/talent-acquisition', '/for/agencies', '/for/product-teams', '/for/revenue-teams', '/for/insurance-operations', '/for/sales-teams']
export const deskPathSet = new Set(deskPathList)

/* The bar's button where a desk's offer isn't the two weeks (30 Nov 2026, the seller desk). Kept here, not in the desk's
   words, so the bar stays light. */
export const deskBarStart: Record<string, string> = { '/for/sales-teams': 'Plan your agents' }
