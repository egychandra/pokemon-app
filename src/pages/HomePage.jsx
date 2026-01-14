import { useEffect, useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ListLayout from '../components/layouts/ListLayout'
import { setOffset, setSearchTerm } from '../store/slices/pokemonSlice'
import { fetchPokemons } from '../services/pokemonApi'

const HomePage = () => {
  const dispatch = useDispatch()
  const [localLimit] = useState(20)
  
  const {
    list: pokemons,
    searchResults,
    loading,
    error,
    count,
    offset,
    searchTerm,
  } = useSelector((state) => state.pokemon)
  
  
  // Fetch Pokémon list
  useEffect(() => {
    if (!searchTerm) {
      dispatch(fetchPokemons({ limit: localLimit, offset }))
    }
  }, [dispatch, localLimit, offset, searchTerm])
  
  const handlePageChange = useCallback((page) => {
    const newOffset = (page - 1) * localLimit
    dispatch(setOffset(newOffset))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [dispatch, localLimit])
  
  const handleSearch = useCallback((term) => {
    dispatch(setSearchTerm(term))
  }, [dispatch])
  
  const handleRetry = useCallback(() => {
    if (searchTerm) {
      // Retry search
      dispatch(fetchPokemons({ limit: 1000, offset: 0 }))
    } else {
      // Retry regular fetch
      dispatch(fetchPokemons({ limit: localLimit, offset }))
    }
  }, [dispatch, searchTerm, localLimit, offset])
  
  // Determine which Pokémon to display
  const displayPokemons = searchTerm ? searchResults : pokemons
  const displayCount = searchTerm ? searchResults.length : count
  const currentPage = Math.floor(offset / localLimit) + 1
  const totalPages = Math.ceil(displayCount / localLimit)
  
  return (
    <ListLayout
      title="Pokédex"
      subtitle="Browse through hundreds of Pokémon species. Click on any Pokémon to see detailed information."
      pokemons={displayPokemons}
      loading={loading && !displayPokemons.length}
      error={error}
      onRetry={handleRetry}
      searchProps={{
        onSearch: handleSearch,
        initialValue: searchTerm,
      }}
      paginationProps={{
        currentPage,
        totalPages,
        onPageChange: handlePageChange,
        showNumbers: !searchTerm,
      }}
      showSearch
      showPagination={!searchTerm}
    />
  )
}

export default HomePage