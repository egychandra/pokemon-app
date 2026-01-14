import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './components/layouts/MainLayout'
import Loader from './components/elements/Loader'

// Lazy load pages for performance optimization
const HomePage = lazy(() => import('./pages/HomePage'))
const PokemonDetailPage = lazy(() => import('./pages/PokemonDetailPage'))

function App() {
  return (
    <Router>
      <MainLayout>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </Router>
  )
}

export default App