import { API_ENDPOINTS } from '../constants/api';
import type { StatusFilter } from '../types/character.types';

interface BuildUrlParams {
  page: number;
  name: string;
  status: StatusFilter;
}

/**
 * Builds the Rick & Morty API query URL from filter params.
 * Uses optional chaining-safe URLSearchParams approach so callers
 * never need to worry about empty-string params being appended.
 */
export const buildCharacterUrl = ({ page, name, status }: BuildUrlParams): string => {
  const params = new URLSearchParams();

  params.set('page', String(page));

  if (name?.trim()) {
    params.set('name', name.trim());
  }

  if (status) {
    params.set('status', status);
  }

  return `${API_ENDPOINTS?.characters}?${params.toString()}`;
};
