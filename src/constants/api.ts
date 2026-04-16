export const API_BASE_URL = 'https://rickandmortyapi.com/api';

export const API_ENDPOINTS = {
  characters: `${API_BASE_URL}/character`,
} as const;

export const STATUS_OPTIONS = [
  { label: 'All', value: '' },
  { label: 'Alive', value: 'alive' },
  { label: 'Dead', value: 'dead' },
] as const;

export const DEBOUNCE_DELAY_MS = 400;

export const CHARACTERS_PER_PAGE = 20; // Rick & Morty API default
