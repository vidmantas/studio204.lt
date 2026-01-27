# Simple Analytics Integration

This project uses Simple Analytics for privacy-friendly analytics. Reference: https://docs.simpleanalytics.com/

## Current Setup

Script in `index.html` (before `</body>`):
```html
<script data-collect-dnt="true" async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif?collect-dnt=true" alt="" referrerpolicy="no-referrer-when-downgrade"/></noscript>
```

## Event Tracking

Track custom events with `sa_event()`:

```javascript
// Basic event
sa_event("button_click");

// Event with metadata (requires Business plan)
sa_event("booking_click", { platform: "airbnb" });
```

Common events for this site:
- `booking_airbnb` - Airbnb button clicks
- `booking_bookingcom` - Booking.com button clicks
- `gallery_open` - Lightbox opened
- `contact_form_view` - Contact section viewed

## Script Configuration Options

Add data attributes to the script tag:

| Attribute | Purpose |
|-----------|---------|
| `data-collect-dnt="true"` | Respect Do Not Track (current) |
| `data-mode="hash"` | Track hash-based navigation |
| `data-ignore-pages="/private,/admin"` | Exclude pages |
| `data-auto-collect="true"` | Auto-collect outbound links |

## Goals

Set up goals in Simple Analytics dashboard at https://simpleanalytics.com/studio204.lt/goals

Goals can track:
- Page visits (e.g., scroll to #contact)
- Events (e.g., booking_airbnb fired)

## Automated Events

Enable auto-collection for outbound links, downloads, and emails:
```html
<script data-collect-dnt="true" data-auto-collect="true" async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<script async src="https://scripts.simpleanalyticscdn.com/auto-events.js"></script>
```

## API Access

Stats API (public if enabled in dashboard):
```
https://simpleanalytics.com/studio204.lt.json
```

With API key:
```bash
curl "https://simpleanalytics.com/studio204.lt.json?version=5&fields=pageviews,visitors" \
  -H "Api-Key: YOUR_API_KEY"
```

## Testing Events

Open browser console on the site and run:
```javascript
sa_event("test_event");
```

Check https://simpleanalytics.com/studio204.lt/events to verify.
