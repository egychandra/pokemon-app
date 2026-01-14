import { useState, useEffect, useCallback } from 'react'
import { FaSearch, FaTimes } from 'react-icons/fa'
import Input from '../elements/Input'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchTerm, clearSearch } from '../../store/slices/pokemonSlice'
import { fetchPokemonByName } from '../../services/pokemonApi'

const SearchBar = () => {
  const dispatch = useDispatch()
  const [localSearch, setLocalSearch] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const { isSearching } = useSelector((state) => state.pokemon)
  
  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch.trim()) {
        dispatch(fetchPokemonByName(localSearch.trim()))
        dispatch(setSearchTerm(localSearch.trim()))
      } else {
        dispatch(clearSearch())
      }
    }, 500)
    
    return () => clearTimeout(timer)
  }, [localSearch, dispatch])
  
  const handleClear = useCallback(() => {
    setLocalSearch('')
    dispatch(clearSearch())
  }, [dispatch])
  
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleClear()
    }
  }
  
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Input
          type="text"
          placeholder="Search Pokémon by name or ID..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          icon={<FaSearch className="text-gray-400" />}
          iconPosition="left"
          className="pl-12 pr-12 py-4 text-lg bg-white/80 backdrop-blur-sm"
          aria-label="Search Pokémon"
        />
        
        {localSearch && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Clear search"
          >
            <FaTimes />
          </button>
        )}
        
        {isSearching && (
          <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
            <div className="h-5 w-5 border-2 border-t-transparent border-blue-500 rounded-full animate-spin" />
          </div>
        )}
      </div>
      
      {/* Search suggestions could be added here */}
      {isFocused && localSearch && !isSearching && (
        <div className="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="p-4">
            <p className="text-sm text-gray-500">
              Press Enter to search for &quot;{localSearch}&quot;
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchBar