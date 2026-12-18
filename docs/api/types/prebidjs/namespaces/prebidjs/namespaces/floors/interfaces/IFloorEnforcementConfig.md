# Interface: IFloorEnforcementConfig

> > `readonly` `optional` **auctionDelay**: `number`

## Properties

### auctionDelay?

If an endpoint URL (a Dynamic Floor) is defined, the Price Floors Module will attempt to fetch floor data from
the Floor Provider’s endpoint. When requestBids is called, the Price Floors Module will delay the auction up
to the supplied amount of time in floors.auctionDelay or as soon as the dynamic endpoint returns data,
whichever is first

#### Default

```ts
0
```

***

### bidAdjustment?

> `readonly` `optional` **bidAdjustment**: `boolean`

If `true`, the Price Floors Module will use the bidAdjustment function to adjust the floor per bidder.
If `false` (or no bidAdjustment function is provided), floors will not be adjusted. Note: Setting this
parameter to false may have unexpected results, such as signaling a gross floor when expecting net or vice versa.

#### Default

```ts
true
```

***

### endpoint?

> `readonly` `optional` **endpoint**: [`IFloorEndpoint`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorEndpoint.md)

Controls behavior for dynamically retrieving floors.

Make sure to set an `auctionDelay` if you use a floor price provider.

***

### enforceJS?

> `readonly` `optional` **enforceJS**: `boolean`

If set to `true`, the Price Floors Module will provide floors to bid adapters for bid request matched rules and
suppress any bids not exceeding a matching floor. If set to `false`, the Price Floors Module will still provide
floors for bid adapters, there will be no floor enforcement.

#### Default

```ts
true
```

***

### enforcePBS?

> `readonly` `optional` **enforcePBS**: `boolean`

If set to `true`, the Price Floors Module will signal to Prebid Server to pass floors to it’s bid adapters and
enforce floors. If set to `false`, the pbjs should still pass matched bid request floor data to PBS, however no
enforcement will take place.

#### Default

```ts
false
```

***

### floorDeals?

> `readonly` `optional` **floorDeals**: `boolean`

Enforce floors for deal bid requests.

#### Default

```ts
false
```

***

### floorMin?

> `readonly` `optional` **floorMin**: `number`

The mimimum CPM floor used by the Price Floors Module (as of 4.13). The Price Floors Module will take the
greater of floorMin and the matched rule CPM when evaluating getFloor() and enforcing floors.
