# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static website for Studio 204, an Airbnb/Booking.com rental property in Vilnius Old Town. No build system—plain HTML, CSS, and JavaScript served directly.

## Development

Open `index.html` in a browser or use any local server:
```bash
python3 -m http.server 8000
```

## Deployment

Hosted on GitHub Pages with custom domain (studio204.lt). Push to `main` to deploy.

## Architecture

**Single-page structure:**
- `index.html` - All content in one file with anchor-based navigation
- `css/styles.css` - CSS custom properties for theming, mobile-first responsive design
- `js/main.js` - IIFE pattern handling nav scroll effects, mobile menu, and gallery lightbox

**Images:**
- `images/` - Full-resolution photos
- `images/thumbs/` - Optimized thumbnails for gallery grid

**Analytics:**
Simple Analytics script at end of body with `data-collect-dnt="true"` for privacy compliance.

## Workflow

- **Always make changes to the English version (index.html) first**
- Wait for user confirmation that changes are correct
- Only then apply changes to other language files

## Key Patterns

- CSS variables defined in `:root` for colors, spacing, typography
- Gallery uses `data-full` attributes for lightbox image sources
- External links (Airbnb, Booking.com) use `target="_blank" rel="noopener"`
- Contact form is embedded Google Form iframe
- Map is embedded OpenStreetMap iframe
