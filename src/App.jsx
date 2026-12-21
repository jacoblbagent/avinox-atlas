import { useMemo, useState } from 'react'
import data from './data/bikes.json'
import FilterBar from './components/FilterBar'
import BikeCard from './components/BikeCard'
import BikeTable from './components/BikeTable'
import BikeDetail from './components/BikeDetail'
import { priceFor } from './utils/pricing'
import './App.css'

const bikes = data.bikes
const sources = Object.fromEntries(data.sources.map((source) => [source.id, source]))
const manufacturers = [...new Set(bikes.map((bike) => bike.manufacturer))]
  .sort((a, b) => a.localeCompare(b))

const DEFAULT_FILTERS = {
  query: '',
  category: 'All',
  manufacturer: 'All',
  motor: 'All',
  market: 'all',
  pricedOnly: false,
  sort: 'manufacturer',
}

function byName(a, b) {
  return (
    a.manufacturer.localeCompare(b.manufacturer)
    || a.model.localeCompare(b.model)
    || a.year - b.year
  )
}

function App() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [view, setView] = useState('grid')
  const [selectedId, setSelectedId] = useState(null)

  const filteredBikes = useMemo(() => {
    const query = filters.query.trim().toLowerCase()
    const matching = bikes.filter((bike) => {
      const searchable = [
        bike.manufacturer,
        bike.model,
        bike.year,
        bike.category,
        ...bike.motors,
      ].join(' ').toLowerCase()

      if (query && !searchable.includes(query)) return false
      if (filters.category !== 'All' && bike.category !== filters.category) return false
      if (filters.manufacturer !== 'All' && bike.manufacturer !== filters.manufacturer) return false
      if (filters.motor !== 'All' && !bike.motors.includes(filters.motor)) return false
      if (filters.pricedOnly && !priceFor(bike, filters.market)) return false
      return true
    })

    return matching.sort((a, b) => {
      if (filters.sort === 'model') return a.model.localeCompare(b.model) || byName(a, b)
      if (filters.sort === 'year') return b.year - a.year || byName(a, b)
      if (filters.sort === 'front') {
        return (b.frontTravel ?? -1) - (a.frontTravel ?? -1) || byName(a, b)
      }
      if (filters.sort === 'rear') {
        return (b.rearTravel ?? -1) - (a.rearTravel ?? -1) || byName(a, b)
      }
      return byName(a, b)
    })
  }, [filters])

  const selectedBike = bikes.find((bike) => bike.id === selectedId)
  const pricedCount = bikes.filter((bike) => priceFor(bike)).length
  const motorCount = new Set(bikes.flatMap((bike) => bike.motors)).size

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <div className="brand-mark" aria-label="Avinox Atlas">
            <span className="brand-mark__symbol" aria-hidden="true">A</span>
            <span>AVINOX ATLAS</span>
          </div>
          <div className="site-header__meta">
            <span>2026–2027 catalog</span>
            <span className="site-header__date">Updated Dec 21, 2026</span>
          </div>
        </div>
      </header>

      <main>
        <section className="intro" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">Mountain Bike Index</p>
            <h1 id="page-title">DJI Avinox mountain bikes</h1>
            <p className="intro__summary">
              Every current trail, all-mountain and enduro model in the 2026–2027 catalog,
              with travel, imagery and starting prices where published.
            </p>
          </div>
          <p className="intro__scope">
            Excludes gravel, road and city models. Prices are shown in their published currency.
          </p>
        </section>

        <section className="stats" aria-label="Catalog summary">
          <div><strong>{bikes.length}</strong><span>Model-year entries</span></div>
          <div><strong>{manufacturers.length}</strong><span>Manufacturers</span></div>
          <div><strong>{pricedCount}</strong><span>With listed price</span></div>
          <div><strong>{motorCount}</strong><span>Motor generations</span></div>
        </section>

        <FilterBar
          filters={filters}
          setFilters={setFilters}
          manufacturers={manufacturers}
          resultCount={filteredBikes.length}
          view={view}
          setView={setView}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        {filteredBikes.length === 0 ? (
          <section className="empty-state">
            <h2>No bikes match these filters</h2>
            <p>Try a broader search or reset the catalog.</p>
            <button type="button" onClick={() => setFilters(DEFAULT_FILTERS)}>
              Reset filters
            </button>
          </section>
        ) : view === 'grid' ? (
          <section className="bike-grid" aria-label="Bike catalog">
            {filteredBikes.map((bike) => (
              <BikeCard
                key={bike.id}
                bike={bike}
                market={filters.market}
                onSelect={setSelectedId}
              />
            ))}
          </section>
        ) : (
          <BikeTable bikes={filteredBikes} market={filters.market} onSelect={setSelectedId} />
        )}

        <section className="sources" aria-labelledby="sources-title">
          <div>
            <p className="eyebrow">Data Notes</p>
            <h2 id="sources-title">Sources & scope</h2>
          </div>
          <div className="sources__content">
            <ol>
              {data.sources.map((source) => (
                <li key={source.id}>
                  <a href={source.url} target="_blank" rel="noreferrer">{source.name}</a>
                  <span>{source.use}.</span>
                </li>
              ))}
            </ol>
            <p>
              Starting prices are complete-bike list prices when available, not frame-only offers.
              A dash means no verified price in the selected market. Confirm current pricing and
              availability with the manufacturer before buying.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Avinox Atlas</span>
        <span>{data.scope}.</span>
      </footer>

      {selectedBike && (
        <BikeDetail
          bike={selectedBike}
          sources={sources}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  )
}

export default App