# ZIP Code & City Lookup

A HyperDart React component for natural-language ZIP code, postal code, city, and location lookups.

The component understands user queries such as:

- `zip code 90210`
- `What city is zip code 10001`
- `Which state is zip code 60601`
- `Zip codes for Belmont Massachusetts`
- `Zip codes for Beverly Hills California`

It uses HyperDart's entity recognition and `searchData` to determine the requested location and fetches the corresponding postal information from the Zippopotam.us API.

---

## 🚀 Features

- Natural-language ZIP code lookup
- ZIP code → city/state lookup
- ZIP code → geographic information lookup
- City → ZIP code lookup
- City + state based lookup
- HyperDart `searchData` integration
- Automatic detection of ZIP and city lookup types
- Live data from Zippopotam.us
- Loading and error states
- Responsive result cards
- Displays:
  - ZIP/postal code
  - City
  - State
  - State abbreviation
  - Country
  - Country code
  - Coordinates

---

## 🧠 How It Works

The component follows this flow:

```text
User Query
    │
    ▼
HyperDart Search
    │
    ▼
searchData
    │
    ▼
Location Entity
    │
    ├───────────────┐
    │               │
    ▼               ▼
ZIP_CODES        CITIES
    │               │
    ▼               ▼
ZIP + Country    City + State + Country
    │               │
    ▼               ▼
Zippopotam.us API
    │               │
    └───────┬───────┘
            ▼
       Process JSON
            │
            ▼
       React Component
            │
            ▼
       Location Results