# Type Alias: AdapterOptions

> > **AdapterOptions**: `{ readonly [bidder in BidderCode]?: any }`

Arguments will be added to resulting OpenRTB payload to Prebid Server in every impression
object at `request.imp[].ext.BIDDER`.
