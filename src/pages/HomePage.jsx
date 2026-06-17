import { useSelector } from 'react-redux'
import CarCard from '../components/CarCard'

function HomePage() {
  const cars = useSelector((state) => state.cars.cars)

  return (
    <div className="home-page">
      <h1>Avtomobillər ({cars.length})</h1>
      <div className="cars-grid">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  )
}

export default HomePage
