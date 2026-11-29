# SOLIWAYS 2027 SEO, AEO and GEO Audit

**Audit date:** 2026-11-29
**Scope:** Repository review of the French and English production pages, shared JavaScript, metadata, crawler files, AI-readable summaries, Vercel configuration and current Git state. Findings below describe the state before this change set unless marked resolved.

## Confirmed findings

| Finding | Evidence and effect | Disposition |
|---|---|---|
| Event start time was inconsistent with the supplied official time. | Both Event JSON-LD blocks stated 09:00 +01:00 and the countdown targeted midnight +01:00. | Resolved: pages, countdown and AI-readable facts now use April 13, 2027 at 14:00 +01:00. |
| Structured data published an unsupported end time. | Both Event JSON-LD blocks stated April 16 at 18:00, but no end time was supplied. | Resolved: `endDate` now gives April 16 without an invented time. |
| Historical attendance lacked context in the visible metric. | The pages displayed “+1000 Participants” without saying the number referred to previous editions. | Resolved: labels now identify attendees at previous editions; the +1,000 figure is preserved. |
| English metadata made an unsupported superlative claim. | The English meta description called the event “a leading tech event” without evidence. | Resolved: replaced with descriptive event, venue, date and start-time information. |
| AI-readable material contradicted the event facts. | `llms-full.txt` stated the old start/end times; its theme list did not match the six themes shown on the pages. | Resolved: summary and full text now reflect the official start time, omit an unconfirmed end time, retain the historical attendance figure, and match the published theme list. The generator was updated too. |
| FAQ markup used an unavailable Alpine directive. | The pages use `x-collapse`, but only Alpine core is loaded; `x-show` provides the working open/close behavior. | Resolved: removed the inactive directive while preserving Alpine FAQ toggles. |
| Language switcher links used `.html` aliases. | Vercel `cleanUrls` is enabled, so `/en.html` and `/index.html` redirect to the canonical clean URLs. | Resolved: switcher and footer links now point directly to `/` and `/en`. |
| Sitemap modification dates were stale. | Both sitemap copies had `lastmod` of 2026-10-30 before this set of content changes. | Resolved: updated to 2026-11-29. |

## Confirmed checks that already passed

- Both production pages declare the correct language and distinct canonical URLs on `https://soli-ways.online/`.
- French and English hreflang alternates are reciprocal and include `x-default`.
- Both pages declare mobile viewport metadata, one H1, and a heading hierarchy with no skipped levels. Static link checks found no duplicate IDs or broken fragment links.
- Sitemap contains the two clean canonical page URLs, not `.html` aliases.
- Each page has one parseable JSON-LD graph with Organization, WebSite, WebPage, Event and FAQPage. The English page also has a BreadcrumbList.
- Each language page now has eight visible question-and-answer entries; the FAQPage questions and answers match that visible copy exactly. Questions cover event identity, dates and start time, venue, audience, activities, hackathon, registration/pricing status and previous-edition attendance.
- The Event data identifies SOLICODE in Tangier, Morocco, and the organizer references the SOLIWAYS Organization node. The organization does not use the event name as an alternate brand name.
- Each WebPage references SOLICODE and Artvot as listed partner entities. SOLICODE is also linked to the event venue; neither partner is marked as a sponsor or endorser.
- `llms.txt` and `llms-full.txt` summarize the published four-day programme, distinguish historical attendance from 2027 attendance, and state that registration details and price remain unpublished.
- Open Graph metadata references the existing 1200 x 630 PNG and declares image dimensions and alt text.
- Twitter Card title, description, image and alt metadata are present on both pages.
- `robots.txt` points to the canonical sitemap URL. The deployed `frontend/` copies are authoritative under the Vercel `outputDirectory` setting.
- Vercel configuration blocks `/ui-kit/` and build-tool config routes from public serving.
- The source CSS already includes a reduced-motion media query. The CSS build could not be regenerated because the local Tailwind CLI dependency is not installed.

## Recommendations and remaining limits

- Run a browser-based accessibility review with keyboard and screen-reader checks, plus an axe scan. Static review does not establish full WCAG conformance.
- After deployment, check both canonical pages and crawler files over HTTP, then use Schema.org/Google structured-data validators against the deployed pages.
- Keep the venue address unpublished until an official street address is provided. The current structured data correctly uses only the known venue, city and country.
- Add registration URL, ticket offers, prices, speaker identities or end time only after they are confirmed; none are inferred in this change set.
- Review historical phase reports and non-production design documents separately. They record earlier assumptions and are not part of the deployed SEO surface.

## Validation record

- `node scripts/validate_all.js`: passed after changes (2 pages, 14 internal targets, 2 sitemap URLs).
- JSON-LD parsing and key Event field checks: passed for both pages.
- Re-audit: validator passed with 13 unique internal targets and 44 valid fragment links; it also verifies all eight visible FAQs against FAQPage JSON-LD. Both pages have one H1, no heading-level jumps and no duplicate IDs.
- GEO update: `node scripts/validate_all.js` also checks the organizer, venue website, partner entity references, distinct brand/event identity, and required historical attendance context in the AI-readable files.
- `git diff --check`: passed.
- `python` XML parser: both root and deployed sitemap copies parse and contain exactly the two expected canonical URLs.
- `node scripts/validate_all.js`: also checks document structure, language, viewport, titles, descriptions, indexability, canonical URLs, page hreflang, JSON-LD parsing, image attributes, internal targets and fragments, Open Graph, Twitter Cards, crawler files, sitemap alternates and Vercel routes.
- `npm.cmd run build:css`: attempted; blocked because `tailwindcss` is not installed in `frontend/node_modules`.
- Live HTTP checks were attempted with `curl`; this environment could not connect to `soli-ways.online:443`, so production status codes and redirect responses remain unverified. Static Vercel config sets `cleanUrls: true` and `trailingSlash: false`.
- A standalone HTML5 conformance validator is not installed. Browser accessibility scans and remote rich-result validation were not available from this local audit.
