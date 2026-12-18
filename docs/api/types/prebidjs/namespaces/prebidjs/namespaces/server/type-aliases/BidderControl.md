# Type Alias: BidderControl

> > **BidderControl**: `object`

Configure the A/B test between client and server

## Type declaration

### bidSource

> `readonly` **bidSource**: [`BidSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/BidSource.md)

control the ratio between client and server.
`client` and `server` must add up to `100`.

### includeSourceKvp

> `readonly` **includeSourceKvp**: `boolean`

As a Publisher, I'd like to run tests on one part or my site per one of the other use cases above. I'll use
the test KVP to confirm relative responses, so would like to have the hb_source test KVP coming in even on
pages where the server test isn't running.
