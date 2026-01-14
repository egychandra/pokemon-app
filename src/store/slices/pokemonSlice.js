import { createSlice } from '@reduxjs/toolkit'
import {
  fetchPokemons,
  fetchPokemonById,
  fetchPokemonByName
} from '../../services/pokemonApi'

const initialState = {
  list: [],
  selectedPokemon: null,
  loading: false,
  error: null,
  count: 0,
  offset: 0,
  limit: 20,
  searchTerm: '',
  searchResults: [],
  isSearching: false,
}

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setOffset: (state, action) => {
      state.offset = action.payload
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload
    },
    clearSelectedPokemon: (state) => {
      state.selectedPokemon = null
    },
    clearError: (state) => {
      state.error = null
    },
    clearSearch: (state) => {
      state.searchResults = []
      state.searchTerm = ''
      state.isSearching = false
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Pokémon list
      .addCase(fetchPokemons.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPokemons.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload.results
        state.count = action.payload.count
      })
      .addCase(fetchPokemons.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch Pokémon by ID
      .addCase(fetchPokemonById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPokemonById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedPokemon = action.payload
      })
      .addCase(fetchPokemonById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Search Pokémon by name
      .addCase(fetchPokemonByName.pending, (state) => {
        state.loading = true
        state.isSearching = true
        state.error = null
      })
      .addCase(fetchPokemonByName.fulfilled, (state, action) => {
        state.loading = false
        state.isSearching = false
        state.searchResults = [action.payload]
      })
      .addCase(fetchPokemonByName.rejected, (state, action) => {
        state.loading = false
        state.isSearching = false
        state.error = action.payload
        state.searchResults = []
      })
  },
})

export const {
  setOffset,
  setSearchTerm,
  clearSelectedPokemon,
  clearError,
  clearSearch,
} = pokemonSlice.actions

export default pokemonSlice.reducer