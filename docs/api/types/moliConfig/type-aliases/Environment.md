# Type Alias: Environment

> > **Environment**: `"production"` \| `"test"`

## Production

The production environment enables all requests to DFP / Prebid / A9
and other 3rd party module the ad tag may provide.

This environment needs to be set if the ad tag should be used live.

## Test

The test environment disables all calls to external services and instead
renders placeholder in all available ad slots.

This environment is recommended for early testing to get some visual feedback.
