import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CarDetailPage from './pages/CarDetailPage'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h2>Cars App</h2>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars/:id" element={<CarDetailPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
