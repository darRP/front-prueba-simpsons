import { fetchJson } from './client';
import type {
  Character,
  CharacterDetail,
  Episode,
  Location,
  PaginatedResponse,
} from '../types/simpsons';

export const api = {
  getCharacters: (page: number) => fetchJson<PaginatedResponse<Character>>(`/characters?page=${page}`),
  getCharacter: (id: number) => fetchJson<CharacterDetail>(`/characters/${id}`),

  getLocations: (page: number) => fetchJson<PaginatedResponse<Location>>(`/locations?page=${page}`),
  getLocation: (id: number) => fetchJson<Location>(`/locations/${id}`),

  getEpisodes: (page: number) => fetchJson<PaginatedResponse<Episode>>(`/episodes?page=${page}`),
  getEpisode: (id: number) => fetchJson<Episode>(`/episodes/${id}`),
};
