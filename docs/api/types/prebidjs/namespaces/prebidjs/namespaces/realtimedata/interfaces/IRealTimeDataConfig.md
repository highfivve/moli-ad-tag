# Interface: IRealTimeDataConfig

> > `readonly` **auctionDelay**: `number`

## Properties

### auctionDelay

Defines the maximum amount of time, in milliseconds, the header bidding auction will be delayed while waiting
for a response from the RTD modules as a whole group. The default is 0 ms delay, which means that RTD modules
need to obtain their data when the page initializes.

***

### dataProviders

> `readonly` **dataProviders**: `DataProvider`[]
