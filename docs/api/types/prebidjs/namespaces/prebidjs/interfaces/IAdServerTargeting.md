# Interface: IAdServerTargeting

> For each bidder's bid, Prebid.js will set 4 keys (hb_bidder, hb_adid, hb_pb, hb_size) with their corresponding
> values. The key value pair targeting is applied to the bid's corresponding ad unit. Your ad ops team will have the
> ad server's line items target these keys.

If you'd like to customize the key value pairs, you can overwrite the settings as the below example shows.
 Note that once you updated the settings, let your ad ops team know about the change, so they can update the line
 item targeting accordingly. See the Ad Ops documentation for more information.

 There's no need to include this code if you choose to use the below default setting.

## Properties

### key

> `readonly` **key**: `string`

## Methods

### val()

> **val**(`bidResponse`): `undefined` \| `string`

#### Parameters

• **bidResponse**: [`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md)

returns the key value value. May be undefined, e.g. for `dealId` if not set

#### Returns

`undefined` \| `string`
