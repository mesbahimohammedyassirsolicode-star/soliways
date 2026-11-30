# SOLIWAYS 2027 SEO, AEO and GEO Audit

**Audit date:** 2026-11-30
**Scope:** Repository review of the French and English landing pages, standalone agenda, 404 page, shared JavaScript, metadata, crawler files, AI-readable summaries, Vercel configuration and current Git state. Findings below describe the state before this change set unless marked resolved.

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
| Sitemap modification dates were stale. | Both sitemap copies had `lastmod` of 2026-10-30 before the original change set. | Resolved: updated to 2026-11-30 for the final verified edits. |
| A separately deployed French agenda page had no canonical/indexing policy and included schedule claims absent from the main programme. | `frontend/agenda.html` deploys as `/agenda`, but was absent from the sitemap and had no incoming main-site links. Its day descriptions included unconfirmed speakers/mentors and differed from the six published workshops. | Resolved: kept its layout and interactions, aligned the schedule and opening time, added a clean canonical and `noindex,follow` until a translated equivalent exists. |

## Confirmed checks that already passed

- Both production pages declare the correct language and distinct canonical URLs on `https://soli-ways.online/`.
- French and English hreflang alternates are reciprocal and include `x-default`.
- Both pages declare mobile viewport metadata, one H1, and a heading hierarchy with no skipped levels. Static link checks found no duplicate IDs or broken fragment links.
- Sitemap contains the two clean canonical page URLs, not `.html` aliases.
- Each page has one parseable JSON-LD graph with Organization, WebSite, WebPage, Event, FAQPage, ImageObject, and a shared Place entity. The English page also has a BreadcrumbList.
- Each language page now has eight visible question-and-answer entries; the FAQPage questions and answers match that visible copy exactly. Questions cover event identity, dates and start time, venue, audience, activities, hackathon, registration/pricing status and previous-edition attendance.
- Both language pages use one shared Event `@id` and canonical event URL, with accurate dates and time; the English and French WebPage nodes retain their distinct canonical URLs. The shared Place entity identifies SOLICODE in Tangier, Morocco, and the Event organizer references the SOLIWAYS Organization node. SOLIWAYS and SOLIWAYS 2027 remain distinct entities.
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

- `node scripts/validate_all.js`: passed after changes (2 indexable language pages, 19 local targets including responsive image sources, 44 fragment links, 2 sitemap URLs; it also verifies the noindex agenda policy and countdown timestamp).
- JSON-LD parsing and key Event field checks: passed for both pages.
- Re-audit: validator verifies all eight visible FAQs against FAQPage JSON-LD. Both main pages have one H1, no heading-level jumps and no duplicate IDs.
- GEO update: `node scripts/validate_all.js` also checks the organizer, venue website, partner entity references, distinct brand/event identity, and required historical attendance context in the AI-readable files.
- `git diff --check`: passed.
- `python` XML parser: both root and deployed sitemap copies parse and contain exactly the two expected canonical URLs.
- `node scripts/validate_all.js`: also checks document structure, language, viewport, titles, descriptions, indexability, canonical URLs, page hreflang, JSON-LD parsing and entity relationships, image attributes and responsive image sources, internal targets and fragments, Open Graph, Twitter Cards, crawler files, sitemap alternates, countdown timestamp and Vercel routes.
- `node --check frontend/assets/js/app.js`: passed; the standalone agenda's inline script parsed successfully with `new Function`.
- Sitemap XML parsing and root/deployed sitemap equality: passed.
- `npm.cmd run build:css`: attempted on 2026-11-30; blocked because `tailwindcss` is not installed in `frontend/node_modules`.
- Live HTTP checks were attempted with `curl`; this environment could not connect to `soli-ways.online:443`, so status codes and redirects remain NOT TESTED. The connected Vercel API returned 403 for its project scope, so deployment records are also NOT TESTED.
- A standalone HTML5 conformance validator and browser automation packages are not installed. Browser console errors, desktop/mobile interaction testing, axe/accessibility scans, and remote Google/Schema.org rich-result validation are NOT TESTED.
