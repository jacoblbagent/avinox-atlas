import { ArrowUpRightIcon } from './Icons'
import { assetUrl } from '../utils/assets'
import { formatPrice, marketName, priceFor } from '../utils/pricing'

function travel(value) {
  return value == null ? '—' : `${value} mm`
}

export default function BikeCard({ bike, market, onSelect }) {
  const price = priceFor(bike, market)
  const name = `${bike.manufacturer} ${bike.model}`

  return (
    <article className="bike-card">
      <button
        type="button"
        className="bike-card__image"
        onClick={() => onSelect(bike.id)}
        aria-label={`View details for ${name}`}
      >
        <img
          src={assetUrl(bike.image)}
          alt={bike.imageAlt}
          width="640"
          height="400"
          loading="lazy"
        />
        <span className="bike-card__year">{bike.year}</span>
      </button>

      <div className="bike-card__body">
        <div className="bike-card__maker">
          <span>{bike.manufacturer}</span>
          <span>{bike.category}</span>
        </div>
        <h2>{bike.model}</h2>

        <div className="motor-list" aria-label={`Motor: ${bike.motors.join(', ')}`}>
          {bike.motors.map((motor) => <span key={motor}>{motor}</span>)}
          <span className="motor-list__suspension">{bike.suspension}</span>
        </div>

        <dl className="travel-grid">
          <div>
            <dt>Front travel</dt>
            <dd>{travel(bike.frontTravel)}</dd>
          </div>
          <div>
            <dt>Rear travel</dt>
            <dd>{travel(bike.rearTravel)}</dd>
          </div>
        </dl>

        <div className="bike-card__price">
          <span className="price-label">Starting price</span>
          {price ? (
            <div className="price-line">
              <strong>{formatPrice(price)}</strong>
              <span>{marketName(price.market)}</span>
            </div>
          ) : (
            <strong className="price-empty" aria-label="No verified starting price">—</strong>
          )}
        </div>

        <div className="bike-card__actions">
          <button type="button" onClick={() => onSelect(bike.id)}>Details</button>
          {bike.manufacturerUrl && (
            <a href={bike.manufacturerUrl} target="_blank" rel="noreferrer">
              Manufacturer <ArrowUpRightIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}