import { useEffect } from 'react'
import PokemonHeader from '../features/PokemonHeader'
import { useSelector } from 'react-redux'

const MainLayout = ({ children }) => {
  const { theme } = useSelector((state) => state.ui)
  
  useEffect(() => {
    document.documentElement.className = theme
  }, [theme])
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' ? 'dark bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-white'
    }`}>
      <PokemonHeader />
      
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      
      <footer className="mt-16 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-pokemon-red to-pokemon-blue rounded-full" />
                <span className="text-xl font-bold">Pokédex</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                A modern Pokémon web application built with React
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-600 dark:text-gray-400">
                Data provided by{' '}
                <a 
                  href="https://pokeapi.co" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-pokemon-blue hover:underline"
                >
                  PokéAPI
                </a>
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                © {new Date().getFullYear()} Pokémon Web App. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout