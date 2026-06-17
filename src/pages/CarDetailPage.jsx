import { useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'

const brandColors = {
  BMW: '#0066cc',
  'Mercedes-Benz': '#222222',
  Toyota: '#cc0000',
  Volkswagen: '#003399',
  Hyundai: '#002c5f',
  Kia: '#05141f',
  Audi: '#bb0a14',
  Nissan: '#c71444',
  Honda: '#cc0000',
  Chevrolet: '#d4a017',
}

function CarDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const cars = useSelector((state) => state.cars.cars)
  const car = cars.find((c) => c.id === Number(id))

  if (!car) {
    return (
      <div className="not-found">
        <p>Avtomobil tapılmadı</p>
        <button onClick={() => navigate('/')}>Ana səhifəyə qayıt</button>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Geri
      </button>

      <div className="detail-card">
        <div
          className="detail-image"
          style={{ backgroundColor: brandColors[car.brand] || '#555' }}
        >
          <span className="detail-brand-label">{car.brand}</span>
        </div>

        <div className="detail-info">
          <h1>
            {car.brand} {car.model}
          </h1>
          <p className="detail-price">{car.price.toLocaleString()} AZN</p>

          <table className="detail-table">
            <tbody>
              <tr>
                <td>İl</td>
                <td>{car.year}</td>
              </tr>
              <tr>
                <td>Yürüş</td>
                <td>{car.mileage.toLocaleString()} km</td>
              </tr>
              <tr>
                <td>Rəng</td>
                <td>{car.color}</td>
              </tr>
              <tr>
                <td>Motor</td>
                <td>{car.engine}</td>
              </tr>
              <tr>
                <td>Sürətlər qutusu</td>
                <td>{car.transmission}</td>
              </tr>
              <tr>
                <td>Şəhər</td>
                <td>{car.city}</td>
              </tr>
            </tbody>
          </table>

          <p className="detail-description">{car.description}</p>
        </div>
      </div>
    </div>
  )
}

export default CarDetailPage
