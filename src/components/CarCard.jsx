import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setSelectedCar } from '../store/carsSlice'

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

function CarCard({ car }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleClick() {
    dispatch(setSelectedCar(car))
    navigate(`/cars/${car.id}`)
  }

  return (
    <div className="car-card" onClick={handleClick}>
      <div
        className="car-image"
        style={{ backgroundColor: brandColors[car.brand] || '#555' }}
      >
        <span className="car-brand-label">{car.brand}</span>
      </div>
      <div className="car-info">
        <h3>
          {car.brand} {car.model}
        </h3>
        <p className="car-meta">
          {car.year} il &bull; {car.mileage.toLocaleString()} km &bull; {car.city}
        </p>
        <p className="car-price">{car.price.toLocaleString()} AZN</p>
      </div>
    </div>
  )
}

export default CarCard
