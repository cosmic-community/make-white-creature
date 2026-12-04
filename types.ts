export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObjectBase {
  id: string
  slug: string
  title: string
  type: string
  created_at?: string
  modified_at?: string
}

export interface Character extends CosmicObjectBase {
  type: 'characters'
  metadata: {
    name?: string
    avatar?: CosmicImage
    signature_color?: string
    personality?: string
  }
}

export type WeatherEffect = 'None' | 'Sunshine' | 'Regular Rain' | 'Peanut Butter Rain'

export interface Scene extends CosmicObjectBase {
  type: 'scenes'
  metadata: {
    scene_number?: number | string
    character?: Character | string
    dialogue?: string
    weather_effect?: WeatherEffect | string
    background_image?: CosmicImage
    animation_notes?: string
  }
}

export type WeatherKind = 'none' | 'sunshine' | 'rain' | 'peanut'

export interface StoryFrameCharacter {
  name: string
  slug: string
  avatarUrl: string | null
  color: string
}

// Serializable shape passed from server to the client story player
export interface StoryFrame {
  id: string
  number: number
  title: string
  dialogue: string
  notes: string
  weather: WeatherKind
  weatherLabel: string
  backgroundUrl: string | null
  character: StoryFrameCharacter | null
}