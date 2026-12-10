# Project rules
- All site copy and image URLs live in src/data/site.ts; pages read from it. Why: one place to edit content recreated from sahanexport.com.
- Images are hotlinked from sahanexport.com/wp-content/uploads. Why: faithful copy of the original site without re-hosting.
- Shared header, footer and capacity banner render in __root.tsx via src/components/site/Layout.tsx.
- News uses a dedicated /news route and copy from site.ts; show an honest empty state until real articles are supplied, rather than fabricated announcements.
