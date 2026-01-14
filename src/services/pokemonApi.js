import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_BASE = 'https://pokeapi.co/api/v2'

// Async thunks
export const fetchPokemons = createAsyncThunk(
  'pokemon/fetchList',
  async ({ limit = 20, offset = 0 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_BASE}/pokemon?limit=${limit}&offset=${offset}`
      )
      
      // Fetch details for each Pokémon
      const detailedPokemons = await Promise.all(
        response.data.results.map(async (pokemon) => {
          const details = await axios.get(pokemon.url)
          return {
            ...pokemon,
            id: details.data.id,
            image: details.data.sprites.other['official-artwork'].front_default,
            types: details.data.types,
          }
        })
      )
      
      return {
        ...response.data,
        results: detailedPokemons,
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch Pokémon')
    }
  }
)

export const fetchPokemonById = createAsyncThunk(
  'pokemon/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE}/pokemon/${id}`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch Pokémon details')
    }
  }
)

export const fetchPokemonByName = createAsyncThunk(
  'pokemon/fetchByName',
  async (name, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE}/pokemon/${name.toLowerCase()}`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Pokémon not found')
    }
  }
)