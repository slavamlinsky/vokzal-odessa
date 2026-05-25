# Proposed V2 Architecture

## Product direction

V2 should be a transport-first Odesa portal, with `Одесса-Главная` as the primary anchor and other major hubs as adjacent entities.

It should feel like:

- a modern station and transfer guide
- a multimodal transport reference
- a foundation for a broader city-arrival platform

It should not feel like:

- a brochure recreation of the old PHP site
- a news-heavy portal
- a directory of monetized side topics

## V2 information architecture

### Layer 1. Home

`/`

Purpose:

- brand and trust entry point
- fastest paths to core transport actions
- overview of Odesa transport hubs

Recommended modules:

- hero with primary action links
- current hub cards
- train schedule shortcut
- station services shortcut
- transfer planning shortcut
- multilingual switch
- city-arrival teaser modules

### Layer 2. Transport hubs

Recommended hub routes:

- `/railway-station/` or equivalent flagship station route
- `/airport/`
- `/bus-station/`
- `/privoz-bus-station/`
- `/sea-terminal/`

Each hub page should include:

- overview
- how to get there
- schedules or schedule links
- services
- contacts
- transfer options

### Layer 3. Core journey tasks

Recommended routes:

- `/trains/schedule/`
- `/trains/suburban/`
- `/tickets/`
- `/tickets/refunds/`
- `/station-map/`
- `/services/`
- `/contacts/`
- `/transfers/`

This should become the actual product spine.

### Layer 4. Guides and reference

Recommended routes:

- `/guides/how-to-get-to-the-station/`
- `/guides/airport-to-railway-station/`
- `/guides/bus-station-to-railway-station/`
- `/guides/rail-travel-rules/`
- `/guides/freight/`
- `/history/railway-station/`

### Layer 5. Future city-guide expansion

Recommended future routes:

- `/city-guide/arrivals/`
- `/city-guide/transport-passes/`
- `/city-guide/where-to-stay/`
- `/city-guide/first-day-in-odesa/`

This keeps travel-arrival content possible without making it the V2 core.

## Multilingual URL structure

Recommended long-term structure:

- `/uk/...`
- `/ru/...`
- `/en/...`

Recommended launch compromise for SEO safety:

- keep select legacy-equivalent unprefixed URLs alive during transition
- publish localized equivalents in parallel for strategic pages
- avoid a premature all-at-once language URL flip

## Recommended navigation model

Top nav:

- Trains
- Station
- Transfers
- Services
- Contacts
- Other hubs

Secondary nav or contextual nav:

- Airport
- Bus station
- Sea terminal
- Guides
- History

Avoid carrying forward legacy nav labels like `Новости` or `Квартирное бюро` as primary global navigation.

## Suggested template types

### Hub template

For:

- station
- airport
- bus station
- sea terminal

### Utility template

For:

- schedules
- ticketing
- refunds
- map
- contacts

### Guide template

For:

- transfer how-tos
- rules
- city-arrival help

### Archive template

For:

- legacy news if retained

## Content architecture rules

- one page, one primary traveler task
- structured fact blocks near the top
- supporting context below
- strong cross-linking between related hubs and transfer pages
- each page should declare freshness or review date when facts may change

## Suggested mapping from legacy IA to V2 IA

Legacy to V2:

- `/` -> home plus flagship station entry
- `/service/` -> `/services/` and possibly service detail pages
- `/administration/` -> `/contacts/` plus access information
- `/info/` -> split into schedules, guides, and reference pages
- `/news/` -> archive or modern updates hub
- `/buro/` -> defer, retire, or move later into city-guide arrival services

## Why this architecture is a better foundation

It improves on the legacy site because it is:

- task-based instead of section-based
- transport-first instead of ad-first
- multilingual-ready
- expandable across multiple Odesa transport hubs
- compatible with structured SEO and modern rendering
- flexible enough to grow into a city-guide platform later

## Recommended first-build page set

If we keep the initial rebuild tight, build these first:

- home
- railway station landing
- train schedule
- suburban train schedule
- tickets
- refunds
- station map
- station services
- contacts/access
- one transfer guide
- one other-hub landing page
