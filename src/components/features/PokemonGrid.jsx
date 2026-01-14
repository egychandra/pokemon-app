import { useMemo } from 'react'
import PokemonCard from '../blocks/PokemonCard'
import Loader from '../elements/Loader'
import ErrorMessage from '../elements/ErrorMessage'

const PokemonGrid = ({ 
  pokemons, 
  loading, 
  error, 
  onRetry,
  showSkeletons = true,
}) => {
  // Create skeleton array for loading state
  const skeletons = useMemo(() => 
    Array.from({ length: 8 }, (_, i) => ({ id: i, name: 'loading' })), 
    []
  )
  
  if (error) {
    return (
      <div className="py-12">
        <ErrorMessage 
          message={error} 
          onRetry={onRetry}
          fullWidth
        />
      </div>
    )
  }
  
  if (loading && showSkeletons) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {skeletons.map((skeleton) => (
          <div 
            key={skeleton.id} 
            className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg overflow-hidden animate-pulse"
          >
            <div className="h-48 bg-gradient-to-r from-gray-200 to-gray-300" />
            <div className="p-6 space-y-4">
              <div className="h-6 bg-gray-200 rounded w-3/4" />
              <div className="flex gap-2">
                <div className="h-6 bg-gray-200 rounded w-16" />
                <div className="h-6 bg-gray-200 rounded w-16" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-10 bg-gray-200 rounded" />
                <div className="h-10 bg-gray-200 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }
  
  if (!pokemons?.length && !loading) {
    return (
      <div className="text-center py-20">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">😢</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No Pokémon Found</h3>
          <p className="text-gray-600">
            Try adjusting your search or filter to find what you are looking for.
          </p>
        </div>
      </div>
    )
  }
  
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={`${pokemon.id}-${pokemon.name}`}
            pokemon={pokemon}
          />
        ))}
      </div>
      
      {loading && (
        <div className="flex justify-center py-8">
          <Loader text="Loading more Pokémon..." />
        </div>
      )}
    </>
  )
}

export default PokemonGrid