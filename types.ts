export interface GeneratedImageState {
  original: string | null;
  generated: string | null;
  loading: boolean;
  error: string | null;
}

export enum MemeStyle {
  ANIME_CAT_GIRL = "Anime Cat Girl",
  RETRO_VAPORWAVE = "Retro Vaporwave",
  DEEP_FRIED = "Deep Fried",
  CUSTOM = "Custom"
}
