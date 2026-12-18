# Context Glossary

This file is a glossary of the domain language used in `@highfivve/ad-tag` (moli).
It contains terms and their precise meanings — no implementation details.

## Terms

### Label
A string tag that may be active during an ad pipeline run. Labels come from media-query
size config, auto-detected device, geo/domain resolution, the `addLabel()` runtime API, the
`data-labels` script attribute, the `moliLabels` query parameter (comma-separated), and the
`moli-labels` localStorage entry (JSON string array) — the latter two are debug-only inputs
managed via the debug console's "Debug Labels" section. Labels are immutable within a single
pipeline run.

### Ad Volume
A publisher/page-level ad density setting configured in `Targeting`, overridable per pageview
via the public API or a script attribute. Purely a targeting signal — moli does not interpret
the value itself; it only emits it as [Label]s and GAM key-value targeting for ad ops to build
GAM line-item rules against. Has no relationship to consent, ad-blocking, or any ad-free state.
_Avoid_: confusing with gutefrage's identically-named, identically-labeled (GD-10087) per-user
concept — that one is an admin-set, login-based control that also overrides an ad-free
calculation; this one is page-level config with no user identity and no such override.

### Page Content
What the page is about, expressed as an OpenRTB 2.6 first-party-data object (`ortb2`) under
`Targeting` — the headline (`site.content.title`), the producer of the content
(`site.content.producer.name`, for user generated content the author), the content language, the
IAB categories. Has two halves: a **static** half in the ad tag configuration and a **runtime**
half set per page via `setConfig({ ortb2 })`; they are deep merged, arrays concatenated, the
runtime half winning on scalars. The runtime half is page-scoped and reset on each single-page-app
`requestAds()`, like key-values. Readable as a whole through `getPageTargeting().ortb2` and, by
creatives, over the [Bridge]'s `h5.ortb2` message.
_Avoid_: putting page content in `keyValues` — those are short GAM-shaped targeting signals, and
`adManagerExcludes` gates only the Google Ad Manager path, not the adex, emetriq or roqad modules
(see ADR 0016).

### Bridge
The `window.postMessage` channel between a creative inside an ad iframe and the page, gated by
`bridge.enabled`. Creatives ask by posting a message to the top window; the page replies only to
the window that asked, never by broadcast. There is no origin check on any bridge message.
Messages: `h5.adunit.passback` and `h5.adunit.refresh` (a creative declaring it has no ad) and
`h5.ortb2` (a creative asking for the [Page Content]).

### Passback
A party giving an impression back to the publisher's ads because it has nothing to show there: a
creative through the [Bridge] (`h5.adunit.passback`), or a page widget such as Inline AI through
[Refresh Targeting]. Either way the ad request is marked with the GAM keys `passback=true` and
`passbackOrigin` (who gave the impression back), so ad ops can target and report on it.

### Refresh Targeting
Key-values passed with one refresh call (`refreshAdSlot`, `refreshInfiniteAdSlot`,
`refreshBucket`), valid only for the next ad request of each refreshed slot. Google Ad Manager
only. Per key it wins over slot targeting, which wins over page targeting. moli clears the keys on
the slot's next refresh unless that call sets them again (ADR 0017); a bridge [Passback] of the
same render still sees them.
_Avoid_: custom targeting (GAM's word for all key-values), slot targeting (the configured
`gpt.targeting`, lasts for the page), page targeting (`keyValues`, every slot).

### Label Condition
A predicate over the active labels, expressed as exactly one of `labelAll` (every listed
label active), `labelAny` (at least one active), or `labelNone` (none active).

### Label-Conditioned Config Override
An alternative configuration selected when its Label Condition matches the active labels.
Overrides **fully replace** the default configuration — they do not merge field-by-field. A
config has at most one default plus an ordered list of overrides; the **first** override whose
Label Condition matches wins. If no override matches, the default configuration is used.

Applies to two kinds of configuration:

- **Module config** — entries of `ModulesConfig`. Distinct from the module *activation* gate
  (`labelCondition` on a module config), which only turns a module on or off — an override
  changes *which configuration* an active module runs with.
- **Auction-feature config** — the first-level features of the Global Auction Context
  (`frequencyCap`, `biddersDisabling`, `adRequestThrottling`, `previousBidCpms`,
  `interstitial`, `trackWinningBidder`). Auction features have no activation gate; an override
  with `enabled: false` is the way to turn a feature off for its labels. An override cannot
  exist without a default — overriding a feature that has no base configuration is not
  supported.

### Client Type
The kind of client the embedding app reports the page is running in — `web`, `pwa`, `android`, or
`ios` — originating outside moli (e.g. gutefrage's NMMS). moli has no first-class Client Type field:
the app expresses it as a [Label] (`ios`/`android`) that selects a [Label-Conditioned Config
Override], and separately as key-values (`advertising_id`, keywords) that a module reads from
targeting. `web`/`pwa` are the default — no override, so no label needed.
_Avoid_: os (the emetriq `os` field is *derived* from Client Type, not the same thing); device
(device is `mobile`/`desktop`, an orthogonal axis).

### Geo
Where the user is, as moli resolves it, with two fields and two sources. The fields are
**country** — an ISO 3166-1 alpha-2 code, uppercase (`DE`, `AT`) — and **continent** — a
lowercase label derived from the timezone prefix (`europe`, `america`), not an ISO code. The
sources are the publisher's `targeting.geo` config and, as fallback, detection from the browser
timezone. Precedence between the two is per consumer, not global (see ADR 0015). Geo is emitted
as [Label]s (`DE`, `europe`) and sent to partners (ROQAD's `ctry`).
_Avoid_: geo-IP — moli never resolves an IP address; a partner deriving the country from the
request IP is exactly what moli omits a parameter for when it has no usable country.

### Module

A pluggable feature (`IModule`) with two distinct, independent identity strings — do not
conflate them:

- **`name`** — human-readable display identity, used only in log/debug output. Free-form,
  may contain spaces (e.g. `"Blocklist URLs"`).
- **`configKey`** — the exact key under which the module's configuration lives in
  `ModulesConfig` (e.g. `blocklist`). Typed as `keyof modules.ModulesConfig`, so a mismatch
  is a compile error, not a silent runtime miss. This is the only field used to look up a
  module's configuration.

`name` and `configKey` may differ (e.g. `name: "Blocklist URLs"`, `configKey: "blocklist"`) —
that is expected, not a bug.

### Rewarded Ad
A full-screen ad format the publisher explicitly requests via the `rewardedAd()` runtime API on
a user action, in exchange for granting the user a reward on completion.

### Rewarded Ad Channel
One of the concrete partner integrations capable of serving a Rewarded Ad: `gam` (Google Ad
Manager Rewarded Ads for Web) or `welect` (Welect Ad Chooser). Unlike Interstitial Channel's
generic `c` bucket, each Rewarded Ad Channel names one specific partner integration.

### Rewarded Ad Waterfall
Within a single `rewardedAd()` call, moli attempts each configured Rewarded Ad Channel in
priority order, falling through to the next channel immediately if the current one has no fill.
The call resolves once a channel grants the reward, the user cancels, or every channel is
exhausted.
_Avoid_: priority rotation — that is the Interstitial Channel's session-persisted, cross-page-view
behavior; a Rewarded Ad Waterfall resolves entirely within one call and does not persist state
across calls.

### Rewarded Ad Result
The resolved value of `rewardedAd()`: `granted`, `canceled`, `empty`, or `error`. Every
business outcome, including failure to fill, resolves the promise — the `error` states model
expected conditions like a concurrent call, not exceptions. The promise only rejects on
unexpected technical exceptions, e.g. a crash in an underlying channel integration.

### Welect Token Preflight
An optional check (`checkToken`, default on) that runs before the Rewarded Ad Waterfall when
the `welect` channel is prioritized: a valid existing Welect token — proof the user already
completed a Welect session — short-circuits the whole waterfall to `granted` with the channel's
configured static Reward Payload, without showing an ad on any channel. This avoids re-annoying
users that already earned the reward in this session.

### Reward Payload
The `{ amount: number; type: string }` describing what the user was granted. Mandatory on every
`granted` result, regardless of channel — the `gam` channel supplies it dynamically via its
`rewardedSlotGranted` event; the `welect` channel has no such event, so its payload is a static
value fixed in that channel's configuration. Either way, the publisher always receives the same
payload shape.

### Anchor Channel
One of the two integrations capable of serving a top or bottom Anchor Ad: `gam` (rendered
via GAM's `defineOutOfPageSlot` with `TOP_ANCHOR`/`BOTTOM_ANCHOR`) or `c` (rendered via our
custom sticky header/footer container with prebid demand). Structurally identical to
Interstitial Channel, but governed by a different rotation policy — see Anchor Waterfall.
_Avoid_: conflating with "collapsible anchor ad" — collapsibility is a GAM-UI/line-item
setting applied to the `gam` channel's rendered creative, not a distinct channel or format.

When `gam` is the active channel for a position, the `c` channel's own container (sticky
header for top, sticky footer for bottom) must stay hidden for that position, since GAM is
already serving that anchor slot out-of-page. The container treats an active `gam` channel
the same way it treats a disallowed advertiser on its own render: as a reason to hide.

### Anchor Waterfall
Per anchor position — top, bottom-mobile, bottom-desktop are three independent instances,
each with its own session-persisted priority state — moli attempts the current Anchor
Channel and only rotates priority to the back when it returns an empty ad response (GAM) or
no bid (custom/prebid). The winning channel is kept as long as it keeps delivering.
_Avoid_: Interstitial Channel's rotation policy, which shifts on *every* attempt including a
successful GAM render — that exists to work around a GAM-side frequency cap hard-wired to
the Web Interstitial format specifically, which does not apply to anchor formats.

### Position
The ad slot's configured shape (`in-page`, `anchor-bottom`, `out-of-page-top-anchor`, etc.) —
fixed at config time, never changes at runtime. _Avoid_: confusing with Format Targeting
Value, which describes how a Position actually got rendered this cycle and can vary.

### Format Targeting Value
The raw value carried by GAM's `format` (`f`) key-value targeting on a live ad slot: either
GPT's own `OutOfPageFormat` enum number (the slot was defined as a native GAM out-of-page
format) or one of moli's custom sentinel constants (used when the same Position is instead
rendered through moli's own custom/prebid-backed path rather than a native GAM out-of-page
call — e.g. an Anchor Ad on the `c` Channel). Two slots can share the same Position yet carry
different Format Targeting Values; that's precisely the distinction it exists to capture.
_Avoid_: treating this as just another name for Position — it answers "how was this rendered,"
not "what shape was configured."

### Viewability Override
A per-slot-domId override of what element to monitor for on-screen visibility, in place of
the slot's own container div. A domId maps to an ordered list of override entries; the first
entry whose Viewability Override Condition matches — or that has no condition at all — wins
outright. No matching entry, or the matched entry's target element not being present in the
DOM, means the slot's own div is monitored instead.
_Avoid_: treating the list as a merge — like Label-Conditioned Config Override, the winning
entry replaces, it does not blend with the others.

### Viewability Override Condition
A predicate on a single Viewability Override entry, currently only a `format` field compared
against the slot's live Format Targeting Value. Multiple fields on one condition are ANDed
together; OR is expressed by adding another entry to the list, not by the condition itself.

### Inline AI Integration Mode
One of `auto`, `programmatic`, or `hybrid` — configured explicitly on the InlineAI module
config, mirroring the three integration modes the InlineAI SDK itself supports. Determines
whether the module touches the [Inline AI Placement] list at all:
- **auto**: hard bypass. The module only loads the InlineAI script. It never reads the
  placements list, evaluates a [Placement Label Condition], or pushes any command queue
  entries — the InlineAI dashboard owns all rendering.
- **programmatic**: pushes `['init', { publisherId }]` onto the InlineAI command queue, then
  pushes a `['mount', ...]` entry for every placement whose Placement Label Condition matches.
- **hybrid**: does **not** push `init()` (that would flip the InlineAI SDK itself into
  programmatic mode and disable its dashboard auto-rendering). Still pushes `['mount', ...]`
  for every matching placement, layering explicit placements on top of the dashboard's
  auto-rendered ones.
_Avoid_: confusing this with the InlineAI SDK's own mode detection (which mode it ends up in
is a side effect of what the module pushes, not a separate switch) — see [Inline AI Command
Queue].

### Inline AI Command Queue
The `window.InlineAI.cmd` array the module sets up (`window.InlineAI = window.InlineAI || {};
window.InlineAI.cmd = window.InlineAI.cmd || [];`) before loading the InlineAI script, then
pushes entries onto per the active [Inline AI Integration Mode]. Distinct from moli's own
command queue (`window.moli.que`, drained by `moliGlobal.ts`) — the InlineAI script drains its
*own* queue itself once loaded; the module never drains anything.

### Inline AI Placement
One entry in the module's configured placements list: one of the seven InlineAI placement
types (`widget`, `search-fab`, `search-embed`, `search-icon`, `key-takeaways`,
`single-question`, `basic-embed`), each with its own `name` (our own free-form identifier for
logging/debugging — distinct from moli's `domId`, since a placement's DOM target is a separate
`containerId`/`selector`/`dynamic` field, not an id we assign) and an optional [Placement Label
Condition]. Only consulted in `programmatic` and `hybrid` [Inline AI Integration Mode] — never
in `auto`.

### Placement Label Condition
A [Label Condition] on an [Inline AI Placement], evaluated against the ad pipeline's active
Labels. The module itself does **not** inject a mode label — if a publisher wants to scope a
placement to one [Inline AI Integration Mode] (`labelAll: ['hybrid']`), that label is set up as
a static label in the highfivve portal, the same mechanism as any other label-conditioned
config, rather than a bespoke mode-only field.

### Inline AI SPA Re-run
On non-SPA setups the module applies its [Inline AI Integration Mode] once, in an init step.
On SPA setups (`spa.enabled` in the moli config) it instead uses a configure step that re-runs
once per `requestAds()` cycle, since placements need to be re-mounted for the new page. The
first cycle (`requestAdsCalls__ === 1`) pushes `['init', ...]`/`['mount', ...]` straight away;
every later cycle first pushes `['destroy']` to tear down the previous run's placements before
re-applying the mode - see `docs/inline/init.md`. The InlineAI script itself still loads only
once, regardless of how many cycles run.

### ROQAD Cookie Sync
The call that sets or reads the ROQAD cookie and fires ROQAD's partner sync pixels, integrated
as its own [Module] (`configKey: roqad`). Page data reaches ROQAD only as query parameters on
the call URL. Performed by one of two sync methods: the [ROQAD Mapper] or the
[ROQAD Sync Pixel].
_Avoid_: zeotap — ROQAD belongs to the zeotap family (shared parameter names like `z_e_sha2_l`,
`ctry`) but is a separate integration and is never configured through the zeotap module.

### ROQAD Mapper
The `mapper.js` sync method of the [ROQAD Cookie Sync]: a ROQAD-hosted script that reads TCF
consent from the CMP itself. The default sync method.
_Avoid_: js mode.

### ROQAD Sync Pixel
The pixel sync method of the [ROQAD Cookie Sync]: the sync URL loaded directly in a hidden
iframe, without `mapper.js`. moli must pass the TCF consent (`gdpr`, `gdpr_consent`) itself on
every call.
_Avoid_: direct mode, direct call.

### ROQAD Parameter Mapping
A rule that turns one page key-value into one [ROQAD Cookie Sync] URL parameter (`key` → `parameter`),
with an optional default. All ROQAD parameters are strings; multi-valued key-values become a
comma-separated string. Empty values - unset, blank or an array of blanks - fall back to the
default, or drop the parameter from the URL. Fixed parameters (`zdid`, `env`, `eventType`,
`publisher_name`, `partner_dom`, `ctry`, `z_e_sha2_l`) are not mappings.
_Avoid_: adex mapping definition — adex mappings target structured JSON attributes, ROQAD
mappings target flat URL parameters.

### GPT Targeting Mapping
A rule that turns one page key-value into one prebid first party data target in the ortb2 object.
Five targets exist: `cat`, `sectionCat` and `pageCat` feed `site.cat`, `site.sectioncat` and
`site.pagecat`; `iabV2` and `iabV3` each feed one `site.content.data` object named after the
`iabDataProviderName`, carrying `ext.segtax` 6 (IAB Content Taxonomy 2.2) or 7 (IAB Content
Taxonomy 3) and one segment per key-value entry. A mapping reads the static key-values shipped in
the ad tag and the runtime ones from `setTargeting()` together, runtime replacing static per key
rather than being unioned with it. A mapped `cat` cross-fills all three category targets; a
`sectionCat` or `pageCat` that yields values overrides its half of that cross-fill, and one that
yields nothing leaves the cross-fill standing. `iabV2` and `iabV3` never cross-fill.
_Avoid_: ROQAD Parameter Mapping — those target flat URL parameters on a cookie-sync call, GPT
targeting mappings target the ortb2 object sent into the prebid auction.

### Gmail-Normalised Email
An email address trimmed, lower-cased and, for Gmail addresses, stripped of `.` and of any
`+suffix` before the `@`. The default normalisation highfivve asks publishers to apply before
hashing; the basis of `hem.md5`, `hem.sha1`, `hem.sha256` and `hem.sha256ofMD5`.
_Avoid_: normalised email (ambiguous — say which normalisation).

### Basic-Normalised Email
An email address only trimmed and lower-cased — no Gmail-specific rules. Required by partners
that hash without Gmail rules (ROQAD); the basis of `hem.sha256BasicNormalized`. For non-Gmail
addresses, and Gmail addresses without `.`/`+`, it equals the [Gmail-Normalised Email].
_Avoid_: raw email, unnormalised email.

### IntentIQ Bidders
The bidder codes that receive the IntentIQ id (`modules.intentiq.bidders`). Computed by
highfivve-portal from the publisher's active bidders minus an exclusion the operator chose
(highfivve-portal ADR 0041); moli never sees the exclusion itself. Present and non-empty means
the restriction is in effect and [Manual Win Report] is on; absent means every bidder gets the id.
_Avoid_: excluded bidders (that is the portal's input, not moli's), include list.

### Manual Win Report
Reporting a won prebid bid to IntentIQ explicitly from moli
(`intentIqAnalyticsAdapter_<partner>.reportExternalWin`) instead of letting IntentIQ's analytics
adapter report every win itself. On exactly when [IntentIQ Bidders] are configured, and then only
wins of those bidders are reported.
_Avoid_: external win report (IntentIQ's API name), impression report.

### Microsoft Ads
The SSP partner formerly known as Xandr (and before that AppNexus), selling demand through
Microsoft's Microsoft Monetize platform (IAB GVL id 32). In a moli config it bids under the
bidder code [msft].
_Avoid_: Xandr, AppNexus — both are former names of the partner.

### msft
The Prebid bidder code of [Microsoft Ads], and with it the bidder code of its bids and bid
responses and of its skin format filter. Its bid params are snake_case: a placement is
identified by an integer `placement_id`, or by `member` together with `inv_code`, never all
three; `keywords` is a comma-delimited `key=value` string with one key per value.
_Avoid_: msftstaila — Staila Media's alias of the same adapter, a separate partner.

### appnexus (legacy)
The bidder codes `appnexus` and `appnexusAst` of Prebid's deprecated AppNexus adapter, which
bid for [Microsoft Ads] before [msft] replaced it. Still accepted in a moli config, but
deprecated, as are its bid types and the Xandr skin format filter. Placement ids carry over
to `msft` unchanged.
_Avoid_: using `appnexus` for new configs; reading it as a partner other than Microsoft Ads.
