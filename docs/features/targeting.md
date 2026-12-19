# Targeting

> Targeting allows you to pass key-value pairs to your ad server to help with ad selection and optimization. Moli provides several ways to set targeting values that will be sent with your ad requests.

## Overview

Targeting key-values are used by ad servers and demand-side platforms (DSPs) to:

- Match ads to specific audience segments
- Optimize ad performance based on page context
- Enable programmatic buying with specific criteria
- Improve ad relevance and user experience

## Setting Targeting Values

### Global Targeting

Set targeting values that apply to all ad slots on the page:

```ts
// Set targeting before requesting ads
window.moli.setTargeting('key', 'value');
window.moli.setTargeting('category', 'sports');
window.moli.setTargeting('position', 'sidebar');

// Request ads with targeting applied
window.moli.requestAds();
```

### Per-Page Targeting

For single-page applications, set targeting values for each page:

```ts
// Set page-specific targeting
window.moli.setTargeting('page_type', 'article');
window.moli.setTargeting('article_category', 'technology');
window.moli.setTargeting('author', 'john_doe');

// Request ads for the new page
window.moli.requestAds();
```

### Ad Slot Specific Targeting

Set targeting values for specific ad slots:

```ts
const slot: Moli.AdSlot = {
  domId: 'content_1',
  adUnitPath: '/1234/content_1',
  sizes: [[300, 250], [728, 90]],
  position: 'in-page',
  behaviour: { loaded: 'eager' },
  
  // highlight-start
  gpt: {
    targeting: {
      'slot_position': 'content',
      'content_type': 'article'
    }
  }
  // highlight-end
};
```

## Targeting Configuration

### In MoliConfig

You can set default targeting values in your configuration:

```ts
const moliConfig: Moli.MoliConfig = {
  slots: [ /* ... */ ],
  // highlight-start
  gpt: {
    targeting: {
      'site_section': 'news',
      'content_language': 'en'
    }
  }
  // highlight-end
};
```

### Dynamic Targeting

Use functions to set targeting values dynamically:

```ts
const slot: Moli.AdSlot = {
  domId: 'content_1',
  adUnitPath: '/1234/content_1',
  sizes: [[300, 250]],
  position: 'in-page',
  behaviour: { loaded: 'eager' },
  
  // highlight-start
  gpt: {
    targeting: () => ({
      'page_url': window.location.href,
      'user_agent': navigator.userAgent,
      'timestamp': Date.now().toString()
    })
  }
  // highlight-end
};
```

## Refresh Targeting {#refresh-targeting}

Refresh Targeting are key-values passed with a single refresh call. Google Ad Manager receives them
with exactly the next ad request of the refreshed slots - nothing else. Use them when an ad request
has to be recognisable in GAM (reporting or line item targeting), e.g. because a page widget hands an
impression back to the publisher's ads.

All three refresh APIs accept a `targeting` option:

```ts
// an Inline AI widget hands its impression back to an infinite ad slot
window.moli.refreshInfiniteAdSlot(domId, 'gf_content_x', {
  targeting: { passback: 'true', passbackOrigin: 'inlineAI' }
});

// a manual ad slot
window.moli.refreshAdSlot('content_1', {
  targeting: { passback: 'true', passbackOrigin: 'inlineAI' }
});

// all slots of a bucket
window.moli.refreshBucket('content', { targeting: { foo: 'bar' } });
```

### Lifetime: one ad request

GPT reuses an ad slot for every refresh, and targeting set on it stays. moli clears the Refresh
Targeting keys again on the next refresh of the slot, unless that refresh call sets them again.
Without that, an ad reload after one passback refresh would be reported as a passback forever.

```ts
window.moli.refreshAdSlot('content_1', { targeting: { passback: 'true' } }); // passback=true
window.moli.refreshAdSlot('content_1'); // passback is cleared
```

A [bridge passback](https://highfivve.github.io/moli-ad-tag/docs/features/passback.md) of the creative rendered by that ad request calls GPT directly
and counts as the same ad request, so the keys are still there. A refresh call that sets
`passback: 'true'` therefore blocks a bridge passback of the same render: the bridge only passes back
if `passback` is not set yet.

### Precedence

Per key: refresh call > ad slot targeting (`gpt.targeting` in the slot config) > page key-values
(`setTargeting` / `keyValues`). The slot configuration itself is never changed: once the request is
done, the configured slot targeting applies again.

Keys that moli manages itself win: the Prebid keys (`hb_*`) and the Amazon TAM keys overwrite Refresh
Targeting with the same name, and the format key (`f`) of a refresh call is ignored. moli doesn't
validate the keys otherwise.

### Google Ad Manager only

Refresh Targeting is sent to Google Ad Manager only. Prebid and Amazon TAM don't receive it.

### Queued calls

Refresh calls made before `requestAds()` (or while a single page application is requesting ads, or
after it navigated) are queued with their Refresh Targeting. If the same ad slot is queued twice,
the last call wins entirely, the targeting of both calls is not merged.

## Page content belongs in ortb2, not in key-values

Key-values are short, GAM-shaped targeting signals. Page *content* — an article headline, the
author's name, the content language — belongs in `targeting.ortb2`, moli's OpenRTB 2.6 first
party data field:

```ts
const moliConfig: Moli.MoliConfig = {
  slots: [ /* ... */ ],
  targeting: {
    keyValues: { page_type: 'article' },
    // highlight-start
    ortb2: {
      site: {
        cat: ['IAB1'],
        content: { language: 'de' }
      }
    }
    // highlight-end
  }
};
```

Per-page values go in at runtime, and the two halves are deep merged:

```ts
window.moli.setConfig({
  ortb2: {
    site: {
      content: {
        title: 'How do I bake sourdough bread?',
        producer: { name: 'baker42' }
      }
    }
  }
});
```

Each ORTB field has a standard name, so a partner receiving `site.content.title` knows what it is
holding — a key-value named `qtitle` does not carry that meaning. Note also that
`targeting.adManagerExcludes` only gates the Google Ad Manager path: the adex, emetriq and roqad
modules merge key-values without honouring it, so it is not a way to keep content out of a
partner's hands.

See [`setConfig()`](https://highfivve.github.io/moli-ad-tag/docs/features/set-config.md) for the merge rules and the single-page-app reset, and
[First Party Data](https://highfivve.github.io/moli-ad-tag/docs/features/first-party-data.md) for how the value reaches the prebid bidders.

## Common Targeting Keys

### Content Targeting

- `content_category` - Article or page category
- `content_type` - Type of content (article, video, gallery)
- `content_author` - Content author
- `content_tags` - Content tags or keywords

### User Targeting

- `user_type` - User segment (new, returning, premium)
- `user_location` - Geographic location
- `user_device` - Device type (mobile, desktop, tablet)

### Page Targeting

- `page_type` - Page type (home, article, category)
- `page_section` - Site section
- `page_position` - Ad position on page

### Custom Targeting

- `custom_key` - Any custom key-value pair
- `campaign_id` - Campaign identifier
- `experiment_group` - A/B test group

## Best Practices

### Use Descriptive Keys

```ts
// Good
window.moli.setTargeting('article_category', 'technology');

// Avoid
window.moli.setTargeting('cat', 'tech');
```

### Consistent Naming

```ts
// Use consistent naming across your site
window.moli.setTargeting('content_category', 'sports'); // ✅
window.moli.setTargeting('category', 'sports');        // ❌ Inconsistent
```

### Avoid Sensitive Data

```ts
// Don't include personally identifiable information
window.moli.setTargeting('user_id', '12345');          // ❌ Avoid
window.moli.setTargeting('user_segment', 'premium');   // ✅ Safe
```

### Clear Values

```ts
// Use clear, standardized values
window.moli.setTargeting('device_type', 'mobile');     // ✅ Clear
window.moli.setTargeting('device_type', 'm');          // ❌ Unclear
```

## Integration with Prebid

When using Prebid.js, targeting values can be passed to bidders:

```ts
const slot: Moli.AdSlot = {
  domId: 'content_1',
  adUnitPath: '/1234/content_1',
  sizes: [[300, 250]],
  position: 'in-page',
  behaviour: { loaded: 'eager' },
  
  prebid: {
    adUnit: {
      mediaTypes: {
        banner: { sizes: [[300, 250]] }
      },
      bids: [
        {
          bidder: 'appNexus',
          params: {
            placementId: 123,
            // highlight-start
            keywords: {
              category: 'sports',
              position: 'content'
            }
            // highlight-end
          }
        }
      ]
    }
  }
};
```

## Debugging Targeting

Use the debugging console to verify targeting values:

```ts
// Enable debugging
localStorage.setItem('moliDebug', 'true');

// Check targeting in browser console
```

## API Reference

### Available Methods

- `setTargeting(key, value)` - Set a targeting key-value pair for all ad slots

For detailed API documentation, see the [MoliTag API reference](/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliTag).

### Example Usage

```ts
// Set targeting
window.moli.setTargeting('category', 'sports');
