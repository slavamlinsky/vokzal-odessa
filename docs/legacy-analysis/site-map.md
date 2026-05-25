# Legacy Site Map

## Scope

This document analyzes the current public website at `https://www.vokzal-odessa.com` as a migration reference only.

- Date reviewed: 2026-05-23
- Repository baseline: clean `Next.js 16.2.6` starter
- Goal: preserve search equity and transport intent without rebuilding the legacy PHP experience

## Key observations

- The current site is a small transport portal centered on `Одесса-Главная` railway station.
- Primary navigation is shallow and static.
- The content model is mostly flat HTML pages plus dated news posts.
- The site also cross-links to related transport hubs in Odesa:
  - `/aeroport/`
  - `/avtovokzal/`
  - `/avtovokzal-privoz/`
  - `/morvokzal/`
- The public HTML still uses legacy conventions:
  - Windows-1251 encoding
  - table/layout-era markup
  - mostly static `.htm` pages
  - `http` canonicals in sitemap and HTML

## Crawlable structure

Observed from homepage, section indexes, `robots.txt`, and `sitemap.xml`.

### Top-level navigation

- `/` home
- `/news/` news
- `/service/` station services
- `/buro/` apartment bureau / lodging
- `/info/` informational articles
- `/administration/` station reference and contacts

### Footer transport-hub links

- `/aeroport/` airport
- `/avtovokzal/` central bus station
- `/avtovokzal-privoz/` Privoz bus station
- `/morvokzal/` sea terminal

### High-priority standalone pages

- `/raspisanie_poezdov.htm` train schedule
- `/raspisanie-electropoezdov.htm` suburban train schedule
- `/ticket_price.htm` ticket prices
- `/zakaz_biletov.htm` ticket ordering / booking
- `/karta_vokzala.htm` station map
- `/vozvrat_biletov.htm` ticket refund rules

### Additional informational pages

- `/raspisanie-samoletov.htm` flight schedule
- `/raspisanie-avtobusov.htm` bus schedule
- `/vystavki-raspisanie.htm` events/exhibitions at sea terminal
- `/tarifi-gruzoperevozki.htm` freight tariffs
- `/pravila-perevozki.htm` railway transport rules
- `/prigorodnye-poezda.htm` suburban train overview
- `/perevozka-gruzov.htm` freight transport
- `/railway_history.htm` railway history
- `/vokzal_history.htm` station history

### News archive

- `/news/` is an index of dated article pages
- News URLs follow `news/DD_MM_YYYY.htm`
- Sitemap contains many 2012-2013 articles

## Legacy URL inventory

Observed in `sitemap.xml`:

- 97 total URLs in sitemap
- 6 major index pages:
  - `/`
  - `/news/`
  - `/info/`
  - `/service/`
  - `/buro/`
  - `/administration/`
- 4 related transport-hub section roots:
  - `/aeroport/`
  - `/avtovokzal/`
  - `/avtovokzal-privoz/`
  - `/morvokzal/`
- 11 evergreen static `.htm` content pages with clear transport intent
- large long-tail archive of old news posts

## Navigation intent, not just labels

The current nav labels understate the actual search intent.

- `Новости`: mostly stale rail and Odesa transport news
- `Услуги`: station facilities, service center, left luggage, waiting rooms, baggage
- `Информация`: the highest-value SEO bucket, including schedules, maps, fares, freight, rules, history
- `Справочная`: contact numbers, station access, transport to/from station
- `Квартирное бюро / Недвижимость`: lodging and tourist-assistance content attached to arrivals traffic

## What likely drives organic traffic

Most defensible search intent appears to be:

- Odesa railway station
- Odesa train schedule
- suburban trains / elektrichki
- station contacts / reference phones
- ticket prices / ticket purchase / ticket refund
- station map / how to get there
- airport and bus station schedule spillover

## Migration implications

- Preserve the URL equity of the top transport pages first.
- Treat old news as low-priority archive content, not a V2 product pillar.
- Preserve related-hub authority, but reposition it under a transport portal IA instead of a legacy cross-link farm.
- Do not port ad-heavy, duplicated, or weakly relevant pages one-for-one unless they still serve durable search intent.
