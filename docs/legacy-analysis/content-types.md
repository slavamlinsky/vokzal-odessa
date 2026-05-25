# Legacy Content Types

## Summary

The current public site is not a single coherent product. It is a mix of station reference content, schedule pages, lightweight editorial pages, and tourism-adjacent pages. For the rebuild, content types should be separated by business value and SEO durability.

## Primary legacy content types

### 1. Station hub landing page

Example:

- `/`

Characteristics:

- broad introduction to `Одесса-Главная`
- links to schedules, fares, station map, ticket ordering
- mixes editorial text, utility links, and related-hub links

Migration value:

- very high
- should become the transport portal homepage or flagship station landing

### 2. Section index pages

Examples:

- `/news/`
- `/info/`
- `/service/`
- `/buro/`
- `/administration/`

Characteristics:

- act as category landing pages
- mix SEO copy with internal link lists
- limited structured taxonomy

Migration value:

- medium to high
- good candidates to become proper hub pages in V2

### 3. Evergreen transport utility pages

Examples:

- `/raspisanie_poezdov.htm`
- `/raspisanie-electropoezdov.htm`
- `/ticket_price.htm`
- `/zakaz_biletov.htm`
- `/vozvrat_biletov.htm`
- `/karta_vokzala.htm`

Characteristics:

- strong task intent
- high likelihood of backlinks and long-tail search traffic
- operational, not editorial

Migration value:

- highest
- must be preserved with direct equivalents or precise redirects

### 4. Station services reference pages

Examples:

- `/service/`
- service subsections embedded on page: waiting rooms, baggage, storage, service center, rest rooms

Characteristics:

- semantically important
- currently presented as a long monolithic page
- useful for passengers planning station use

Migration value:

- high
- should be split into structured service entities in V2

### 5. Contacts and access pages

Examples:

- `/administration/`
- station address, phone numbers, access transport

Characteristics:

- local SEO value
- supports trust and “how do I reach/contact the station” intent
- contains operational facts that belong in structured data

Migration value:

- high
- should become a core station info module

### 6. Related transport-hub landing pages

Examples:

- `/aeroport/`
- `/avtovokzal/`
- `/avtovokzal-privoz/`
- `/morvokzal/`

Characteristics:

- broaden the domain beyond rail
- signal future transport-portal potential
- some pages may have independent search value

Migration value:

- high strategically
- medium in initial build scope

### 7. Informational transport articles

Examples:

- `/pravila-perevozki.htm`
- `/tarifi-gruzoperevozki.htm`
- `/perevozka-gruzov.htm`
- `/prigorodnye-poezda.htm`
- `/railway_history.htm`
- `/vokzal_history.htm`

Characteristics:

- semi-evergreen
- part reference, part SEO article
- mixed quality and freshness

Migration value:

- mixed
- keep only pages that map to durable transport intent or topical authority

### 8. News articles

Examples:

- `/news/10_10_2013.htm`
- `/news/03_10_2013.htm`

Characteristics:

- old
- likely low freshness value
- may still receive residual traffic from long-tail queries

Migration value:

- low as product content
- medium as URL-retention/redirect concern

### 9. Lodging / city-arrival assistance pages

Examples:

- `/buro/`

Characteristics:

- legacy monetization layer
- connected to arrivals at the station
- blends housing, tourism, and transport arrival intent

Migration value:

- low in phase 1 transport-first build
- strategic only if expanded later into city-guide / arrival services

## Recommended V2 content model

Use a cleaner model than the legacy site:

- `transport_hub`
- `station`
- `route_or_schedule_page`
- `service`
- `contact_point`
- `travel_guide`
- `policy_or_howto`
- `news_update`
- `city_arrival_guide`

## Content types to preserve first

- station landing pages
- schedule pages
- ticketing and refund pages
- station services
- contact/access pages
- related transport hub pages with clear search demand

## Content types to de-prioritize

- stale news archive
- lodging inventory and apartment-bureau style copy
- weak or duplicative SEO articles
- event pages that are no longer transport-relevant

## Editorial principle for V2

If a page helps a traveler answer one of these questions, it belongs in the early rebuild:

- How do I depart or arrive?
- What is the schedule?
- How do I buy, refund, or understand tickets?
- Where is the station and how do I navigate it?
- What services are available on-site?
- How do I transfer between rail, bus, airport, and sea terminal?

If not, it should move to later phases, archive handling, or retirement.
