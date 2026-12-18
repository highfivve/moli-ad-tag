# Type Alias: RoqadSyncMethod

> > **RoqadSyncMethod**: `"mapper"` \| `"pixel"`

How the ROQAD Cookie Sync is performed.

- `mapper` - loads ROQAD's `mapper.js` as a script tag. The script reads the TCF consent from
  the CMP itself. Every sync leaves a script tag and a `<div>` in the page.
- `pixel` - loads the sync URL directly in a hidden iframe and passes the TCF consent as URL
  parameters. The previous iframe is removed on every sync. Recommended for single page
  applications.
