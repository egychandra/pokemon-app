import { configureStore } from '@reduxjs/toolkit'
import pokemonReducer from './slices/pokemonSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    pokemon: pokemonReducer,
    ui: uiReducer,
  },
})

store.dispatch