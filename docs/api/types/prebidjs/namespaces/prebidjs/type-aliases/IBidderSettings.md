# Type Alias: IBidderSettings

> > **IBidderSettings**: \{ \[bidder in BidderCode \| "standard"\]?: IBidderSetting \}

The bidderSettings object provides a way to define some behaviors for the platform
and specific adapters. The basic structure is a 'standard' section with defaults for
all adapters, and then one or more adapter-specific sections that override behavior
for that bidder.

Defining bidderSettings is optional; the platform has default values for all of the options. Adapters may specify their own default settings, though this isn't common. Some sample scenarios where publishers may wish to alter the default settings:

- using bidder-specific ad server targeting instead of Prebid-standard targeting
- passing additional information to the ad server
- adjusting the bid CPM sent to the ad server

## See

https://prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.bidderSettings
