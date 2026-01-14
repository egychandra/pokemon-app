const statConfig = {
  hp: {
    label: 'HP',
    color: 'from-red-500 to-red-600',
    icon: '❤️',
    max: 255,
  },
  attack: {
    label: 'Attack',
    color: 'from-orange-500 to-orange-600',
    icon: '⚔️',
    max: 190,
  },
  defense: {
    label: 'Defense',
    color: 'from-yellow-500 to-yellow-600',
    icon: '🛡️',
    max: 250,
  },
  'special-attack': {
    label: 'Sp. Atk',
    color: 'from-blue-500 to-blue-600',
    icon: '🌀',
    max: 194,
  },
  'special-defense': {
    label: 'Sp. Def',
    color: 'from-green-500 to-green-600',
    icon: '🌟',
    max: 250,
  },
  speed: {
    label: 'Speed',
    color: 'from-purple-500 to-purple-600',
    icon: '⚡',
    max: 200,
  },
}

const PokemonStats = ({ stats }) => {
  const calculatePercentage = (baseStat, statName) => {
    const config = statConfig[statName]
    return Math.min(100, (baseStat / config.max) * 100)
  }
  
  const getStatLabel = (statName) => {
    return statConfig[statName]?.label || statName.replace('-', ' ').toUpperCase()
  }
  
  const getStatColor = (statName) => {
    return statConfig[statName]?.color || 'from-gray-500 to-gray-600'
  }
  
  const getStatIcon = (statName) => {
    return statConfig[statName]?.icon || '📊'
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-2xl font-bold text-gray-800">Base Stats</h3>
        <div className="text-sm text-gray-500">
          Total: {stats?.reduce((sum, stat) => sum + stat.base_stat, 0) || 0}
        </div>
      </div>
      
      <div className="space-y-4">
        {stats?.map((stat) => {
          const statName = stat.stat.name
          const percentage = calculatePercentage(stat.base_stat, statName)
          
          return (
            <div key={statName} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getStatIcon(statName)}</span>
                  <span className="font-medium text-gray-700">
                    {getStatLabel(statName)}
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-500">Base</span>
                  <span className="font-bold text-gray-900 min-w-12 text-right">
                    {stat.base_stat}
                  </span>
                  <span className="text-sm text-gray-500">Effort</span>
                  <span className="font-bold text-gray-900 min-w-12 text-right">
                    {stat.effort}
                  </span>
                </div>
              </div>
              
              <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`absolute h-full bg-gradient-to-r ${getStatColor(statName)} rounded-full transition-all duration-1000`}
                  style={{ 
                    width: `${percentage}%`,
                    animation: 'slideIn 0.5s ease-out'
                  }}
                />
                <div className="absolute inset-0 flex">
                  {[0, 25, 50, 75, 100].map((mark) => (
                    <div
                      key={mark}
                      className="h-full w-px bg-white/50"
                      style={{ left: `${mark}%` }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 px-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
                <span>150</span>
                <span>200+</span>
              </div>
            </div>
          )
        })}
      </div>
      
      <style>{`
        @keyframes slideIn {
          from {
            width: 0;
          }
          to {
            width: var(--target-width);
          }
        }
      `}</style>
    </div>
  )
}

export default PokemonStats