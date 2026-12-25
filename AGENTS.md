# Project rules
- Imported copy and photo defaults live in src/data/site.ts; managed content overrides them through ContentProvider. Why: preserve the original site while allowing staff edits.
- Imported photos are stored as assets under src/assets/legacy and resolved by original upload path in site.ts, with a fallback when a photo was not recovered. Why: the domain now serves this app, so the original upload URLs no longer exist.
- Shared header, footer and capacity banner render in __root.tsx via src/components/site/Layout.tsx.
- News uses a dedicated /news route and copy from site.ts; show an honest empty state until real articles are supplied, rather than fabricated announcements.
- Keep the compact header through tablet widths (desktop navigation starts at xl); use shrinkable card text and wrapping quote buttons so long product names never widen the viewport.
- Staff CMS records use separate entity tables with JSON payloads; defaults in content-model.ts hydrate imported records until their first edit, preserving original source copy without duplicate seeds.
- Public content is loaded through a publishable client and published-only policies; staff writes and user administration verify roles server-side, with roles only in user_roles.
- Staff routes live under _authenticated/admin and use email/password accounts with public signup disabled; administrators manage accounts, editors manage content.
- Website photos use private Lovable Cloud storage; public reads sign only paths referenced by published content because workspace policy disallows public buckets.
- Managed menu items link only to existing destinations, support one dropdown level, and reject cycles; they never create pages.

- Admin presentation stays scoped to the admin layout and editors, using shared semantic tokens; dashboard counts come from managed content rather than illustrative analytics. Why: keep the public site unchanged and staff metrics truthful.
- News detail routes use `news_.$id.tsx` so `/news/:id` renders independently of the listing; resolve only published IDs and preserve the CMS row ID as the stable address.
- Photos supplied by Sahan live in public/photos and are referenced through `own()` in site.ts; the CMS image rule accepts `/photos/` paths. Why: saved records keep full image addresses, so hashed build paths would break.
