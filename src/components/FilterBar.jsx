import { GridIcon, SearchIcon, TableIcon } from './Icons'
import { MARKET_OPTIONS } from '../utils/pricing'

const CATEGORIES = ['All', 'Trail', 'All-mountain', 'Enduro']
const MOTORS = ['All', 'M1', 'M2', 'M2S']

export default function FilterBar({
  filters,
  setFilters,
  manufacturers,
  resultCount,
  view,
  setView,
  onReset,
}) {
  const update = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  const hasActiveFilters = (
    filters.query
    || filters.category !== 'All'
    || filters.manufacturer !== 'All'
    || filters.motor !== 'All'
    || filters.market !== 'all'
    || filters.pricedOnly
    || filters.sort !== 'manufacturer'
  )

  return (
    <section className="controls" aria-label="Catalog filters">
      <div className="controls__primary">
        <label className="search-field">
          <span className="sr-only">Search manufacturer or model</span>
          <SearchIcon />
          <input
            type="search"
            value={filters.query}
            onChange={(event) => update('query', event.target.value)}
            placeholder="Search manufacturer or model"
          />
        </label>

        <label className="select-field">
          <span>Manufacturer</span>
          <select
            value={filters.manufacturer}
            onChange={(event) => update('manufacturer', event.target.value)}
          >
            <option value="All">All manufacturers</option>
            {manufacturers.map((manufacturer) => (
              <option key={manufacturer} value={manufacturer}>{manufacturer}</option>
            ))}
          </select>
        </label>

        <label className="select-field">
          <span>Price market</span>
          <select
            value={filters.market}
            onChange={(event) => update('market', event.target.value)}
          >
            {MARKET_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>

        <label className="select-field">
          <span>Sort</span>
          <select
            value={filters.sort}
            onChange={(event) => update('sort', event.target.value)}
          >
            <option value="manufacturer">Manufacturer A–Z</option>
            <option value="model">Model A–Z</option>
            <option value="year">Newest model year</option>
            <option value="front">Most front travel</option>
            <option value="rear">Most rear travel</option>
          </select>
        </label>

        <div className="view-switch" role="group" aria-label="Results layout">
          <button
            type="button"
            className={view === 'grid' ? 'is-active' : ''}
            aria-pressed={view === 'grid'}
            onClick={() => setView('grid')}
          >
            <GridIcon /> Grid
          </button>
          <button
            type="button"
            className={view === 'table' ? 'is-active' : ''}
            aria-pressed={view === 'table'}
            onClick={() => setView('table')}
          >
            <TableIcon /> Table
          </button>
        </div>
      </div>

      <div className="controls__secondary">
        <div className="chip-group" role="group" aria-label="Category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={filters.category === category ? 'chip is-active' : 'chip'}
              aria-pressed={filters.category === category}
              onClick={() => update('category', category)}
            >
              {category === 'All' ? 'All categories' : category}
            </button>
          ))}
        </div>

        <span className="controls__divider" aria-hidden="true" />

        <div className="chip-group" role="group" aria-label="Motor">
          {MOTORS.map((motor) => (
            <button
              key={motor}
              type="button"
              className={filters.motor === motor ? 'chip is-active' : 'chip'}
              aria-pressed={filters.motor === motor}
              onClick={() => update('motor', motor)}
            >
              {motor === 'All' ? 'All motors' : motor}
            </button>
          ))}
        </div>

        <label className="price-toggle">
          <input
            type="checkbox"
            checked={filters.pricedOnly}
            onChange={(event) => update('pricedOnly', event.target.checked)}
          />
          <span>Listed price only</span>
        </label>
      </div>

      <div className="controls__results">
        <p aria-live="polite">
          Showing <strong>{resultCount}</strong> {resultCount === 1 ? 'entry' : 'entries'}
        </p>
        {hasActiveFilters && (
          <button type="button" className="reset-button" onClick={onReset}>
            Reset filters
          </button>
        )}
      </div>
    </section>
  )
}