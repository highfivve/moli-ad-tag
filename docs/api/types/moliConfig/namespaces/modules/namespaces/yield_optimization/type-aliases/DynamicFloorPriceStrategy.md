# Type Alias: DynamicFloorPriceStrategy

> > **DynamicFloorPriceStrategy**: `"max"` \| `"min"` \| `"second-highest"`

Defines the strategy used to determine the dynamic floor price based on bid CPMs in the last auctions on the same position.

Available strategies:
- 'max': Selects the highest previous bid CPM.
- 'min': Selects the lowest previous bid CPM.
- 'second-highest': Selects the second highest bid CPM.
