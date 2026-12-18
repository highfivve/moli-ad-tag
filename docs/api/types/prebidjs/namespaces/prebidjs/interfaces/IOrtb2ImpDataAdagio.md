# Interface: IOrtb2ImpDataAdagio

> Adagio moved some of their logic into an RTD Module with Prebid 9.5.0.
> The change also requires to put some additional information in the `adUnit.ortb2Imp.ext.data` object.

## See

https://adagioio.notion.site/Prebid-9-Adagio-required-updates-compatible-from-Prebid-9-5-f62d02d67d604e0187a800afefadb29d

## Properties

### divId?

> `optional` **divId**: `string`

Required - Former 'bids.params.adUnitElementId'

***

### placement?

> `optional` **placement**: `string`

Same as 'bids.params.placement'
