# Interface: SinglePageAppCleanupConfigRequested

> This cleanup configuration destroys only the ad slots that are requested after navigation.
> Replacement for the old `destroyAllAdSlots` setting.

It allows publishers to keep all ad slots alive on navigation and only destroy the ones
that are requested.

Use with caution and test properly.

## Use cases

This setting can be used for publishers that have more "static" ad slots, like
mobile sticky, footer ad or skyscraper that should not be destroyed on every page navigation
and that have users that navigation a lot on the page, e.g. swiping through images or profiles.
With this setting the more persistent ad slots are refreshed through ad reload or timed by the
publisher, while other content positions are refreshed on navigation.

## Properties

### slots

> `readonly` **slots**: `"requested"`
