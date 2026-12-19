# 17. Refresh Targeting lasts one ad request

Date: 2026-12-18

## Status

Accepted

## Context

GD-10786: Inline AI hands impressions back to the publisher's ads by calling
`moli.refreshInfiniteAdSlot(domId, 'gf_content_x')`. Google Ad Manager has to recognise exactly
these ad requests (reporting and line item targeting), so they need `passback=true` and
`passbackOrigin=inlineAI` - on that one ad request only. No refresh call could carry targeting, so
`refreshAdSlot`, `refreshInfiniteAdSlot` and `refreshBucket` gain a generic `targeting` option:
**Refresh Targeting** (see `CONTEXT.md`).

GPT reuses the slot it defined for a domId for every following ad request, and targeting set on a
GPT slot stays until something clears it. So the question is how long Refresh Targeting lasts.

Options:

1. **Sticky**: the keys stay on the GPT slot, like targeting set through `setTargeting` on the
   slot. An ad reload (or any later refresh) of a slot that was refreshed once as a passback would
   be reported and targeted as a passback for the rest of the page. That breaks exactly the
   reporting this exists for.
2. **The caller clears it**: the caller passes `{ passback: null }` (or similar) with its next call.
   The calls that follow are mostly not made by the caller - the ad reload module, lazy loading, the
   bridge, the publisher's own code - and don't know about keys someone else set. Same failure as 1.
3. **One-shot**: moli clears the keys it set from a refresh call on that slot's next refresh through
   the ad pipeline, unless that call sets them again.

## Decision

Refresh Targeting lasts one ad request (option 3). Same rule for regular and infinite slots.

- Each refresh call derives the ad slot of its request from the config slot, with the call's
  targeting merged into the slot targeting (`gpt.targeting`), the call winning per key - the same
  way `sizesOverride` and infinite slots already derive their slot. Config slots are never changed,
  and a batched request of several slots stays one GAM request.
- When the ad pipeline defines (or reuses) the GPT slot, it clears the keys that the previous ad
  request of that GPT slot set from its slot targeting and the current one doesn't set. The
  configured slot targeting is the same for every ad request, so these are exactly the Refresh
  Targeting keys of the previous call. Keys set on the GPT slot by anyone else (Prebid, Amazon TAM,
  the format key, a bridge passback) are left alone.
- A bridge passback calls GPT's `refresh` directly and bypasses the ad pipeline. It counts as the
  same ad request: the keys are still there.
- A refresh call that sets `passback=true` blocks a later bridge passback of the same render, as
  the bridge only passes back while `passback` is unset. That is the loop protection between the
  two kinds of passback.
- Precedence per key: refresh call > slot targeting > page key-values. moli does not validate the
  keys, but keys it manages itself win: the Prebid (`hb_*`) and Amazon TAM keys are set later in
  the ad pipeline and overwrite them, and the format key (`f`) of a call is dropped, as moli sets it
  only once when the GPT slot is defined and a refresh call must not replace it for good.
- Google Ad Manager only. The keys are not sent to Prebid (`ortb2Imp`) or Amazon TAM.

## Consequences

- An ad reload after a passback refresh is a normal ad request again.
- A queued call keeps its targeting; if a slot is queued twice, the last call wins entirely and the
  targeting is not merged.
- Slot identity: code that looks up a slot in the config again (instead of using the slot of the
  ad pipeline run) doesn't see the call's targeting. Today only the GPT slot definition reads slot
  targeting, so nothing is affected.
- The keys are set on the GPT slot when the ad pipeline defines the slots, not when the ad is
  requested. If a run fails or drops the slot after that, the keys stay on the GPT slot until the
  slot's next refresh through the ad pipeline; a bridge passback in between still sees them.
- Fallback, if deriving slots turns out wrong: leave the slot untouched and pass a per-run map
  `domId → targeting` in the ad pipeline run options, read when the GPT slots are defined. The
  clearing rule stays the same.
