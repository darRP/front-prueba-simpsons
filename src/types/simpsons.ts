export interface PaginatedResponse<T> {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
  results: T[];
}

export interface Character {
  id: number;
  name: string;
  portrait_path: string;
  occupation: string;
  status: string;
  age: number | null;
  phrases?: string[];
}

export interface CharacterDetail extends Character {
  description?: string;
  gender?: string;
  birthdate?: string | null;
  first_appearance_ep_id?: number;
  first_appearance_sh_id?: number;
  first_appearance_ep?: MediaAppearance;
  first_appearance_sh?: MediaAppearance;
}

export interface MediaAppearance {
  id: number;
  airdate: string;
  description: string;
  episode_number: number;
  image_path: string;
  name: string;
  season: number;
  synopsis: string;
}

export interface Location {
  id: number;
  name: string;
  image_path: string;
  town: string;
  use: string;
}

export interface Episode {
  id: number;
  name: string;
  image_path: string;
  synopsis: string;
  season: number;
  episode_number: number;
  airdate: string;
}
