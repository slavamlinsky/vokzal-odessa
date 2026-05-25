# Transport Entities And Topical Clusters

## Core entities

### Primary rail entity

- `Одесса-Главная` railway station

Likely canonical data fields for V2:

- official/common name
- localized names: UA / RU / EN
- address
- geo coordinates
- station type
- contact numbers
- rail services offered
- on-site amenities
- onward transport options

### Related transport hubs

- Odesa airport
- central bus station
- Privoz bus station
- sea terminal / passenger port

These are already part of the public site’s transport graph and should be treated as first-class entities in the future architecture, even if only lightly represented at first.

### Service entities

Observed on the legacy site:

- ticket office
- service center
- waiting rooms
- premium waiting rooms
- rest rooms
- left luggage / storage
- baggage office
- apartment bureau
- taxi ordering
- group transport booking
- freight and baggage transport support

### Journey-support entities

- train schedules
- suburban train schedules
- ticket prices
- ticket ordering
- ticket refunds
- station map
- directions to station
- freight rules / tariffs

### Transport access entities

Observed on `administration/`:

- marshrutka routes
- trolleybus routes
- tram routes
- taxi as fallback access mode

These can become structured “how to get there” modules rather than buried copy.

## Primary topical clusters

### 1. Railway station brand cluster

Queries likely served:

- Odesa railway station
- Odessa Glavnaya
- вокзал Одесса
- жд вокзал Одесса

Content focus:

- station overview
- location
- contacts
- services
- map

Priority:

- highest

### 2. Rail schedule cluster

Queries likely served:

- train schedule Odesa
- расписание поездов Одесса
- suburban trains Odesa
- расписание электричек Одесса

Content focus:

- departures
- arrivals
- suburban network
- route explanations

Priority:

- highest

### 3. Ticketing cluster

Queries likely served:

- buy train tickets Odesa
- ticket prices Odesa station
- refund train ticket Odesa

Content focus:

- buying
- prices
- refunds
- advance purchase windows

Priority:

- highest

### 4. Station operations and amenities cluster

Queries likely served:

- luggage storage Odesa station
- waiting room Odesa station
- services at Odesa railway station

Content focus:

- amenities
- passenger comfort
- baggage
- accessibility
- family/assistance services

Priority:

- high

### 5. Interchange and local mobility cluster

Queries likely served:

- how to get to Odesa station
- airport to railway station Odesa
- bus station to train station Odesa

Content focus:

- transfers between rail, airport, bus, sea terminal
- tram/trolleybus/marshrutka access
- arrival planning

Priority:

- high

### 6. Multi-hub Odesa transport cluster

Queries likely served:

- Odesa airport schedule
- Odesa bus station schedule
- Odesa sea terminal

Content focus:

- related transport hubs
- modal comparison
- transfer planning

Priority:

- high strategically
- medium in initial launch

### 7. Rules, freight, and specialist rail information cluster

Queries likely served:

- rail freight tariffs Ukraine
- railway transport rules Ukraine

Content focus:

- freight
- regulations
- transport rules

Priority:

- medium

### 8. History and city-context cluster

Queries likely served:

- history of Odesa railway station
- Odesa rail history

Content focus:

- heritage
- station history
- city identity

Priority:

- medium
- good support content, not the product core

## Entity conclusions for V2

The strongest V2 entity graph is:

- `city`
- `transport_hub`
- `station`
- `route`
- `schedule`
- `service`
- `operator`
- `access_mode`
- `guide`

This is better than preserving the old section-based model because it supports:

- multilingual content
- structured SEO
- future city-guide expansion
- cross-linking between hubs
- more precise templates in Next.js
