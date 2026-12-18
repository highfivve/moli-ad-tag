# Type Alias: UserActivityParameters

> > **UserActivityParameters**: `object`

## Type declaration

### userActivityDuration

> `readonly` **userActivityDuration**: `number`

The duration in milliseconds the page is considered to be "actively used" after the last user action. Changes to page visibility
always directly set the state to inactive.

### userBecomingInactiveDuration

> `readonly` **userBecomingInactiveDuration**: `number`

The duration in milliseconds after that we start listening for new user actions to keep the "active" state. This was introduced
such that we don't keep up expensive listeners on all user actions all the time.

Must be smaller than userActivityDuration.
