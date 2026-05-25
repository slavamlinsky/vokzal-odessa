# Migration Strategy

## Migration goal

Rebuild the site progressively as a modern transport-first portal on Next.js, while preserving the strongest existing URL equity and transport-related search intent.

## Non-goals

- Do not recreate the old PHP layout or information architecture verbatim.
- Do not migrate low-value ad placements, legacy markup patterns, or thin SEO copy one-to-one.
- Do not make lodging/apartment-bureau content a phase-1 product pillar.

## SEO-safe migration principles

### Preserve intent before preserving structure

For the highest-value URLs, the replacement page must answer the same query intent even if the design, template, and content model change.

### Keep the strongest legacy URLs alive early

Phase 1 should cover direct successors for:

- `/`
- `/raspisanie_poezdov.htm`
- `/raspisanie-electropoezdov.htm`
- `/ticket_price.htm`
- `/zakaz_biletov.htm`
- `/karta_vokzala.htm`
- `/service/`
- `/administration/`
- `/info/`

### Use 301 redirects only when a strong equivalent exists

- Redirect one-to-one where intent matches closely.
- If multiple weak legacy pages merge into one stronger V2 page, map them deliberately and document the consolidation.
- Avoid mass redirecting unrelated pages to `/`.

### Preserve crawl continuity

- ship XML sitemaps from day one
- keep internal links crawlable
- maintain consistent canonical strategy
- preserve metadata for core pages before visual refinement

### Respect current authority distribution

The current site’s authority is concentrated in unprefixed legacy URLs. Because of that, localization should be introduced carefully rather than forcing an immediate full URL reset.

## Recommended rollout

### Phase 0. Discovery and redirect inventory

- catalog all sitemap URLs
- label each URL as:
  - keep
  - consolidate
  - archive
  - retire
- map legacy titles and metadata for high-value pages

### Phase 1. Core rail launch

Launch a useful public minimum with direct replacements for the core rail intent.

Recommended page set:

- home / flagship station landing
- train schedules
- suburban train schedules
- ticketing guide
- ticket refunds
- station map and access
- station services
- contacts / reference

Success criteria:

- strongest transport queries have live modern pages
- no important legacy URL is left without a good destination
- technical SEO is stable

### Phase 2. Multi-hub expansion

Add modern landing pages for:

- airport
- central bus station
- Privoz bus station
- sea terminal

Also add:

- transfer guides between hubs
- “how to get from A to B” content
- transport comparison pages

### Phase 3. Knowledge and guide layer

Add:

- history pages
- rules/policies
- traveler guides
- arrival guides
- future city-guide pages

### Phase 4. Archive decisions

For old news:

- preserve as static archive only if traffic/backlinks justify it
- otherwise redirect category/archive URLs to a modern updates or news hub
- no need to preserve every stale article as a first-class content object

## Multilingual migration strategy

### Recommended language approach

Support:

- `uk`
- `ru`
- `en`

### Recommended URL approach

Use explicit locale paths for new content:

- `/uk/...`
- `/ru/...`
- `/en/...`

For SEO safety, do not immediately deprecate the unprefixed core URLs. Instead:

- phase 1: keep core legacy-equivalent URLs live and useful
- phase 1: add localized variants for key pages
- phase 2+: decide whether unprefixed URLs remain the primary market URLs or become a locale selector / redirect layer

This avoids forcing a risky total URL reset at launch.

### Language-content priorities

- `uk`: strategic long-term primary language
- `ru`: important legacy demand capture because current public site is Russian-led
- `en`: traveler and tourism utility language

### Hreflang strategy

- provide `uk-UA`, `ru-UA`, and `en`
- keep canonicals self-referential per locale page
- ensure language alternates point to true equivalents, not near-matches

## Information consolidation strategy

### Keep as standalone pages

- train schedules
- suburban schedules
- station services
- contacts
- station map / access
- ticketing / refunds

### Merge into stronger hub pages

- scattered transport-reference articles with overlapping intent
- thin service descriptions
- duplicate ticketing guidance

### Defer or retire

- apartment bureau as a core nav item
- stale news as a growth strategy
- weakly relevant event pages unless they support a real transport or city-guide need

## Technical strategy for the Next.js rebuild

Use the current repo as a progressive foundation, not as a full build target yet.

- Next.js App Router
- route-driven content architecture
- locale-aware metadata generation
- static generation for evergreen reference content where possible
- structured data for transport hub, organization, breadcrumb, and article types where appropriate
- redirect map managed centrally

## First redirect priority list

Priority 1:

- `/raspisanie_poezdov.htm`
- `/raspisanie-electropoezdov.htm`
- `/ticket_price.htm`
- `/zakaz_biletov.htm`
- `/administration/`
- `/service/`
- `/karta_vokzala.htm`

Priority 2:

- `/info/`
- `/aeroport/`
- `/avtovokzal/`
- `/avtovokzal-privoz/`
- `/morvokzal/`
- `/vozvrat_biletov.htm`

Priority 3:

- history pages
- freight pages
- old news archive

## Recommended content quality bar for migrated pages

Every migrated page should improve on the legacy version by being:

- clearer
- more structured
- more localized
- easier to scan on mobile
- more explicit about freshness and scope
- less dependent on filler SEO prose

## Main risk to avoid

The biggest migration mistake would be replacing high-intent utility pages with generic branded pages that look modern but answer less. The rebuild should modernize delivery, not dilute transport usefulness.
