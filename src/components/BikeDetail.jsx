import { useEffect, useRef } from 'react'
import { CloseIcon, ArrowUpRightIcon } from './Icons'
import { assetUrl } from '../utils/assets'
import { allPrices, formatPrice, marketName } from '../utils/pricing'

function travel(value) {
  return value == null ? '—' : `${value} mm`
}

export default function BikeDetail({ bike, sources, onClose }) {
  const closeButton = useRef(null)
  const prices = allPrices(bike)
  const titleId = `bike-detail-${bike.id}`

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    closeButton.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="detail-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeButton}
          type="button"
          className="detail-dialog__close"
          onClick={onClose}
          aria-label="Close details"
        >
          <CloseIcon />
        </button>

        <div className="detail-dialog__image">
          <img src={assetUrl(bike.image)} alt={bike.imageAlt} width="720" height="450" />
          <a href={bike.catalogUrl} target="_blank" rel="noreferrer">
            Image via Powered by Avinox <ArrowUpRightIcon />
          </a>
        </div>

        <div className="detail-dialog__content">
          <p className="detail-dialog__maker">{bike.manufacturer} · {bike.year}</p>
          <h2 id={titleId}>{bike.model}</h2>

          <div className="detail-dialog__badges">
            <span>{bike.category}</span>
            {bike.motors.map((motor) => <span key={motor}>Avinox {motor}</span>)}
            <span>{bike.suspension}</span>
          </div>

          <dl className="spec-grid">
            <div><dt>Front travel</dt><dd>{travel(bike.frontTravel)}</dd></div>
            <div><dt>Rear travel</dt><dd>{travel(bike.rearTravel)}</dd></div>
            <div><dt>Battery</dt><dd>{bike.battery || '—'}</dd></div>
            <div><dt>Wheels</dt><dd>{bike.wheels || '—'}</dd></div>
          </dl>

          <section className="detail-dialog__prices" aria-labelledby={`${titleId}-prices`}>
            <h3 id={`${titleId}-prices`}>Starting price</h3>
            {prices.length > 0 ? (
              <ul>
                {prices.map((price) => (
                  <li key={price.market}>
                    <span>{marketName(price.market)}</span>
                    <strong>{formatPrice(price)}</strong>
                    <a
                      href={sources[price.sourceId].url}
                      target="_blank"
                      rel="noreferrer"
                      title={`Price source: ${sources[price.sourceId].name}`}
                    >
                      [{price.sourceId}]
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="price-empty">—</p>
            )}
          </section>

          <div className="detail-dialog__links">
            {bike.manufacturerUrl && (
              <a
                className="button-link button-link--primary"
                href={bike.manufacturerUrl}
                target="_blank"
                rel="noreferrer"
              >
                Manufacturer page <ArrowUpRightIcon />
              </a>
            )}
            <a className="button-link" href={bike.catalogUrl} target="_blank" rel="noreferrer">
              Specifications & source <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}