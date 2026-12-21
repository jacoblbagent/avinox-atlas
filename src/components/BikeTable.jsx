import { ArrowUpRightIcon } from './Icons'
import { assetUrl } from '../utils/assets'
import { formatPrice, marketName, priceFor } from '../utils/pricing'

function travel(value) {
  return value == null ? '—' : `${value} mm`
}

export default function BikeTable({ bikes, market, onSelect }) {
  return (
    <div className="table-wrap">
      <table className="bike-table">
        <caption className="sr-only">Avinox mountain bikes and published specifications</caption>
        <thead>
          <tr>
            <th scope="col">Bike</th>
            <th scope="col">Manufacturer</th>
            <th scope="col">Year</th>
            <th scope="col">Category</th>
            <th scope="col">Motor</th>
            <th scope="col" className="numeric">Front</th>
            <th scope="col" className="numeric">Rear</th>
            <th scope="col" className="numeric">Starting price</th>
            <th scope="col"><span className="sr-only">Links</span></th>
          </tr>
        </thead>
        <tbody>
          {bikes.map((bike) => {
            const price = priceFor(bike, market)
            const name = `${bike.manufacturer} ${bike.model}`
            return (
              <tr key={bike.id}>
                <td>
                  <button
                    type="button"
                    className="table-bike"
                    onClick={() => onSelect(bike.id)}
                    aria-label={`View details for ${name}`}
                  >
                    <img src={assetUrl(bike.image)} alt="" width="96" height="60" loading="lazy" />
                    <span>{bike.model}</span>
                  </button>
                </td>
                <td>{bike.manufacturer}</td>
                <td>{bike.year}</td>
                <td>{bike.category}</td>
                <td>{bike.motors.join(' / ')}</td>
                <td className="numeric">{travel(bike.frontTravel)}</td>
                <td className="numeric">{travel(bike.rearTravel)}</td>
                <td className="numeric">
                  {price ? (
                    <span className="table-price">
                      <strong>{formatPrice(price)}</strong>
                      <small>{marketName(price.market)}</small>
                    </span>
                  ) : (
                    <span className="price-empty" aria-label="No verified starting price">—</span>
                  )}
                </td>
                <td>
                  {bike.manufacturerUrl && (
                    <a
                      className="table-link"
                      href={bike.manufacturerUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${name} manufacturer page`}
                    >
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}