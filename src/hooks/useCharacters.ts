import { useState, useEffect, useCallback } from 'react';
import axios, { AxiosError } from 'axios';

import type { ApiResponse, Character, StatusFilter } from '../types/character.types';
import { buildCharacterUrl } from '../utils/buildCharacterUrl';
import useDebounce from './useDebounce';

interface UseCharactersParams {
  page: number;
  name: string;
  status: StatusFilter;
}

interface UseCharactersReturn {
  characters: Character[];
  totalPages: number;
  loading: boolean;
  error: string | null;
}

/**
 * Custom hook that fetches Rick & Morty characters from the API.
 *
 * - Debounces the `name` filter to reduce API calls while typing.
 * - Resets to page 1 whenever filters change (handled by the caller).
 * - Returns a stable error string so the UI can display it directly.
 * - Uses optional chaining when reading nested API response fields.
 */
const useCharacters = ({ page, name, status }: UseCharactersParams): UseCharactersReturn => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedName = useDebounce(name);

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const url = buildCharacterUrl({ page, name: debouncedName, status });
      const { data } = await axios.get<ApiResponse>(url);

      // Optional chaining guards against unexpected API shape changes
      setCharacters(data?.results ?? []);
      setTotalPages(data?.info?.pages ?? 1);
    } catch (err) {
      const axiosError = err as AxiosError;
      // 404 means no results matched the filters — not a true error
      if (axiosError?.response?.status === 404) {
        setCharacters([]);
        setTotalPages(1);
      } else {
        setError(axiosError?.message ?? 'Failed to fetch characters. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, [page, debouncedName, status]);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  return { characters, totalPages, loading, error };
};

export default useCharacters;
