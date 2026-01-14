import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaSun, FaMoon } from 'react-icons/fa'
import { useSelector, useDispatch } from 'react-redux'
import { toggleTheme } from '../../store/slices/uiSlice'

const PokemonHeader = () => {
  const location = useLocation()
  const dispatch = useDispatch()
  const { theme } = useSelector((state) => state.ui)
  
  const isActive = (path) => {
    return location.pathname === path
  }
  
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-r from-pokemon-red via-pokemon-yellow to-pokemon-blue rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-full" />
              </div>
              <div className="absolute inset-0 animate-ping bg-gradient-to-r from-pokemon-red/20 via-pokemon-yellow/20 to-pokemon-blue/20 rounded-full" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pokemon-blue via-pokemon-purple to-pokemon-red bg-clip-text text-transparent">
                Pokédex
              </h1>
              <p className="text-xs text-gray-500">Modern Pokémon App</p>
            </div>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive('/')
                  ? 'bg-gradient-to-r from-pokemon-blue/10 to-pokemon-purple/10 text-pokemon-blue'
                  : 'text-gray-600 hover:text-pokemon-blue hover:bg-gray-100'
              }`}
            >
              <FaHome className="inline mr-2" />
              Home
            </Link>
          </nav>
          
          {/* Theme Toggle */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <FaMoon className="text-gray-700" />
              ) : (
                <FaSun className="text-yellow-500" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default PokemonHeader