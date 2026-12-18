# Type Alias: UprModel

> > **UprModel**: `"static"` \| `"fixed"` \| `"g"` \| `"disabled"`

The *delivery* alphabet for the `upr_model` key-value.

These are the values the yield optimization config endpoint actually sends and that the ad
tag forwards verbatim to Google Ad Manager. The ad tag is a dumb pipe: it does not know what
each value means in GAM. Whether a rule produces a header bidding floor is decided by the
backend and sent as `pbFloor`, not inferred from this value.

- `static`: price rule cohorts in an A/B test
- `fixed`: 100% of the traffic gets this fixed price rule
- `g`: Google decides the price per query (Target CPM or Google Optimized Floors)
- `disabled`: pricing is deliberately switched off for this ad unit

Note that the backend distinguishes more states than this (its *domain* alphabet splits `g`
into Target CPM and Google Optimized). That distinction is deliberately invisible here,
because the GAM custom dimension budget is tight.
