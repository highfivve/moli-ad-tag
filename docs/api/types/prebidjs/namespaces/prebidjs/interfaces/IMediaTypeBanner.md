# Interface: IMediaTypeBanner

> For AdUnits with MediaType: banner

## Properties

### pos?

> `readonly` `optional` **pos**: `0` \| `1` \| `3` \| `4` \| `5` \| `6` \| `7`

OpenRTB page position value:

- 0=unknown
- 1=above-the-fold
- 3=below-the-fold
- 4=header
- 5=footer
- 6=sidebar
- 7=full-screen

#### See

https://www.iab.com/wp-content/uploads/2016/03/OpenRTB-API-Specification-Version-2-5-FINAL.pdf

***

### sizes

> `readonly` **sizes**: [`number`, `number`][]

All the sizes that this ad unit can accept.
Hint: Some SSPs handles only the first size, so keep that in mind.
