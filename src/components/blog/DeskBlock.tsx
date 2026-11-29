import { StageScene } from '../stage/StageScene'
import { Signature } from '../superagents/Signature'
import { scenesA } from '../../content/superAgents/scenes-a'
import { scenesB } from '../../content/superAgents/scenes-b'
import { sellerScene } from '../../content/superAgents/scene-seller'
import type { DeskId } from '../../content/blog/types'

/* A real-world picture in an article (30 Nov 2026, Seun: "amazing illustrations ... for these blogs and thesis", on the
   bar of real logos and realistic mockups). `signature` is the thesis's picture: one super agent and one job across five
   real windows, one log. Any other id is one of the thesis's what if desks (content/superAgents/scenes-a.ts and
   scenes-b.ts): the outside world the agent meets, the decision, the result and the fleet. Both adapt to the article's
   width. Each carries its own caption, so the block's `caption` is the article's note on disk only. */

const scenes = { ...scenesA, ...scenesB, seller: sellerScene }
const ui = { log: 'Event log', example: 'Example', real: 'Real run', replay: 'Replay', built: 'Built for millions of agents' }

export function DeskBlock({ desk }: { desk: DeskId }) {
  return (
    <div className="s-art-ill s-art-wide s-art-desk">
      {desk === 'signature' ? <Signature /> : <StageScene scene={scenes[desk]} ui={ui} place={desk} />}
    </div>
  )
}
