/* The desk pages' addresses (29 Nov 2026), with nothing else imported, so the router can send each to pages/Desk.tsx
   and the layout can give them the landing bar without carrying the desks' words. The words are content/desks/. */
export const deskPathList = ['/for/support-operations', '/for/recruiting', '/for/talent-acquisition', '/for/agencies', '/for/product-teams', '/for/revenue-teams', '/for/insurance-operations']
export const deskPathSet = new Set(deskPathList)
