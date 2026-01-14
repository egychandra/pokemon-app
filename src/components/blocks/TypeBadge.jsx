const typeColors = {
  normal: { bg: 'bg-type-normal', text: 'text-white' },
  fire: { bg: 'bg-type-fire', text: 'text-white' },
  water: { bg: 'bg-type-water', text: 'text-white' },
  electric: { bg: 'bg-type-electric', text: 'text-black' },
  grass: { bg: 'bg-type-grass', text: 'text-white' },
  ice: { bg: 'bg-type-ice', text: 'text-black' },
  fighting: { bg: 'bg-type-fighting', text: 'text-white' },
  poison: { bg: 'bg-type-poison', text: 'text-white' },
  ground: { bg: 'bg-type-ground', text: 'text-black' },
  flying: { bg: 'bg-type-flying', text: 'text-white' },
  psychic: { bg: 'bg-type-psychic', text: 'text-white' },
  bug: { bg: 'bg-type-bug', text: 'text-white' },
  rock: { bg: 'bg-type-rock', text: 'text-white' },
  ghost: { bg: 'bg-type-ghost', text: 'text-white' },
  dark: { bg: 'bg-type-dark', text: 'text-white' },
  dragon: { bg: 'bg-type-dragon', text: 'text-white' },
  steel: { bg: 'bg-type-steel', text: 'text-black' },
  fairy: { bg: 'bg-type-fairy', text: 'text-black' },
  unknown: { bg: 'bg-gray-500', text: 'text-white' },
}

const TypeBadge = ({ type, size = 'md', showIcon = false }) => {
  const typeInfo = typeColors[type.toLowerCase()] || typeColors.normal
  
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-6 py-2 text-base',
  }
  
  const getTypeIcon = (type) => {
    // This would be replaced with actual icons
    const icons = {
      fire: '🔥',
      water: '💧',
      grass: '🌿',
      electric: '⚡',
      psychic: '🔮',
      ice: '❄️',
      dragon: '🐉',
      dark: '🌑',
      fairy: '✨',
      fighting: '🥊',
      flying: '🕊️',
      poison: '☠️',
      ground: '🏜️',
      rock: '🪨',
      bug: '🐛',
      ghost: '👻',
      steel: '⚙️',
      normal: '⚪',
    }
    
    return icons[type.toLowerCase()] || '⚪'
  }
  
  return (
    <span
      className={`${typeInfo.bg} ${typeInfo.text} ${sizes[size]} rounded-full font-semibold capitalize inline-flex items-center justify-center shadow-sm`}
    >
      {showIcon && (
        <span className="mr-1.5 text-lg">{getTypeIcon(type)}</span>
      )}
      {type}
    </span>
  )
}

export default TypeBadge