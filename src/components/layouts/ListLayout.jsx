import SearchBar from '../blocks/SearchBar'
import PokemonGrid from '../features/PokemonGrid'
import Pagination from '../blocks/Pagination'

const ListLayout = ({
  title = 'Pokémon List',
  subtitle,
  pokemons,
  loading,
  error,
  onRetry,
  searchProps,
  paginationProps,
  showSearch = true,
  showPagination = true,
}) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pokemon-blue via-pokemon-purple to-pokemon-red bg-clip-text text-transparent">
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
      
      {/* Search */}
      {showSearch && searchProps && (
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar {...searchProps} />
        </div>
      )}
      
      {/* Content */}
      <div>
        <PokemonGrid
          pokemons={pokemons}
          loading={loading}
          error={error}
          onRetry={onRetry}
        />
      </div>
      
      {/* Pagination */}
      {showPagination && paginationProps && (
        <div className="mt-12">
          <Pagination {...paginationProps} />
        </div>
      )}
    </div>
  )
}

export default ListLayout