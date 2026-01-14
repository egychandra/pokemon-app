import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import TypeBadge from '../blocks/TypeBadge'
import PokemonStats from '../features/PokemonStats'

const DetailLayout = ({
  pokemon,
  loading,
  error,
  onRetry,
}) => {
  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pokemon-blue mx-auto mb-4" />
        <p className="text-gray-600">Loading Pokémon details...</p>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">😢</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Pokémon Not Found</h3>
        <p className="text-gray-600 mb-6">{error}</p>
        <div className="space-x-4">
          <Link
            to="/"
            className="btn-primary"
          >
            <FaArrowLeft className="inline mr-2" />
            Back to Pokédex
          </Link>
          <button
            onClick={onRetry}
            className="btn-secondary"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }
  
  if (!pokemon) return null
  
  const imageUrl = pokemon.sprites?.other?.['official-artwork']?.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
  
  return (
    <div className="max-w-6xl mx-auto">
      {/* Back button */}
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-pokemon-blue hover:text-blue-700 font-medium transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Pokédex</span>
        </Link>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-pokemon-blue via-pokemon-purple to-pokemon-red p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white capitalize mb-2">
                {pokemon.name}
              </h1>
              <div className="flex items-center space-x-4">
                <span className="text-2xl font-bold text-white/80">
                  #{pokemon.id.toString().padStart(3, '0')}
                </span>
                <div className="flex space-x-2">
                  {pokemon.types?.map((typeInfo) => (
                    <TypeBadge 
                      key={typeInfo.type.name} 
                      type={typeInfo.type.name}
                      size="lg"
                      showIcon
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left column - Image and basic info */}
            <div>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-8 mb-8">
                <div className="relative">
                  <img
                    src={imageUrl}
                    alt={pokemon.name}
                    className="w-full h-auto max-h-96 object-contain animate-float"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent" />
                </div>
              </div>
              
              {/* Basic info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl text-center">
                  <div className="text-sm text-gray-500 dark:text-gray-400">Height</div>
                  <div className="text-xl font-bold">
                    {(pokemon.height / 10).toFixed(1)} m
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl text-center">
                  <div className="text-sm text-gray-500 dark:text-gray-400">Weight</div>
                  <div className="text-xl font-bold">
                    {(pokemon.weight / 10).toFixed(1)} kg
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl text-center">
                  <div className="text-sm text-gray-500 dark:text-gray-400">Base Exp</div>
                  <div className="text-xl font-bold">
                    {pokemon.base_experience || '???'}
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl text-center">
                  <div className="text-sm text-gray-500 dark:text-gray-400">Moves</div>
                  <div className="text-xl font-bold">
                    {pokemon.moves?.length || 0}
                  </div>
                </div>
              </div>
              
              {/* Abilities */}
              {pokemon.abilities && (
                <div className="mt-8">
                  <h3 className="text-2xl font-bold mb-4">Abilities</h3>
                  <div className="flex flex-wrap gap-2">
                    {pokemon.abilities.map((ability) => (
                      <span
                        key={ability.ability.name}
                        className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 text-pokemon-blue dark:text-blue-300 rounded-full font-medium capitalize"
                      >
                        {ability.ability.name.replace('-', ' ')}
                        {ability.is_hidden && ' (Hidden)'}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Right column - Stats */}
            <div>
              <PokemonStats stats={pokemon.stats} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailLayout