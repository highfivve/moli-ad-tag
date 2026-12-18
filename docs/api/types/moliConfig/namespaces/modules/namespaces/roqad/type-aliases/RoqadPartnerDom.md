# Type Alias: RoqadPartnerDom

> > **RoqadPartnerDom**: `"href"` \| `"path"`

Which parts of the page URL are sent as `partner_dom` parameter.

- `path` - origin and path, e.g. `https://www.example.com/news/article`. Query string and
  fragment are dropped, as they may carry user data such as `token` or `user_id` that ROQAD
  must not receive.
- `href` - `window.location.href`, the full page URL including query string and fragment.

Credentials in the URL (`https://user:pass@...`) are never sent with `path`.
