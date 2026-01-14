import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import DetailLayout from '../components/layouts/DetailLayout'
import { clearSelectedPokemon } from '../store/slices/pokemonSlice'
import { fetchPokemonById } from '../services/pokemonApi'

const PokemonDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  
  const { 
    selectedPokemon: pokemon, 
    loading, 
    error 
  } = useSelector((state) => state.pokemon)
  
  // Fetch Pokémon details
  useEffect(() => {
    if (id) {
      dispatch(fetchPokemonById(id))
    }
    
    return () => {
      dispatch(clearSelectedPokemon())
    }
  }, [dispatch, id])
  
  const handleRetry = () => {
    if (id) {
      dispatch(fetchPokemonById(id))
    }
  }
  
  // Handle 404
  useEffect(() => {
    if (error && error.includes('not found')) {
      navigate('/404', { replace: true })
    }
  }, [error, navigate])
  
  return (
    <DetailLayout
      pokemon={pokemon}
      loading={loading}
      error={error}
      onRetry={handleRetry}
    />
  )
}

export default PokemonDetailPage