import { memo } from 'react'
import { Link } from 'react-router-dom'
import TypeBadge from './TypeBadge'

const PokemonCard = memo(({ pokemon }) => {
  const imageUrl = pokemon.image || 
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
  
  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      className="group relative block"
    >
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 h-full animate-fade-in hover:scale-[1.02]">
        {/* ID badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-gradient-to-r from-pokemon-blue/10 to-pokemon-purple/10 text-pokemon-blue font-bold rounded-full text-sm">
            #{pokemon.id.toString().padStart(3, '0')}
          </span>
        </div>
        
        {/* Image container */}
        <div className="relative h-48 bg-gradient-to-b from-blue-50 to-white flex items-center justify-center p-4">
          <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-pokemon-blue to-pokemon-purple" />
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="relative z-1 w-40 h-40 object-contain group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`
            }}
          />
        </div>
        
        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 capitalize mb-2 group-hover:text-pokemon-blue transition-colors">
            {pokemon.name}
          </h3>
          
          {/* Types */}
          <div className="flex flex-wrap gap-2 mb-4">
            {pokemon.types?.map((typeInfo) => (
              <TypeBadge key={typeInfo.type.name} type={typeInfo.type.name} />
            )) || (
              <>
                <TypeBadge type="normal" />
                <TypeBadge type="unknown" />
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
})

PokemonCard.displayName = 'PokemonCard'

export default PokemonCard