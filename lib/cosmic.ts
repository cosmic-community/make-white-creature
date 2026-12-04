import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import { safeColor } from '@/lib/colors'
import type { Character, CosmicImage, Scene, StoryFrame, WeatherKind } from '@/types'

// Write client (server-side only). Page reads go through getCosmic().
export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function getImageUrl(image: unknown): string | null {
  if (typeof image === 'object' && image !== null && 'imgix_url' in image) {
    const url = (image as CosmicImage).imgix_url
    return typeof url === 'string' && url.length > 0 ? url : null
  }
  return null
}

export function getWeatherKind(value: unknown): WeatherKind {
  const v = getMetafieldValue(value).toLowerCase()
  if (v.includes('peanut')) return 'peanut'
  if (v.includes('rain')) return 'rain'
  if (v.includes('sun')) return 'sunshine'
  return 'none'
}

export function getCharacterName(character: Character): string {
  return getMetafieldValue(character.metadata?.name) || character.title
}

export function getSceneNumber(scene: Scene): number {
  const n = Number(getMetafieldValue(scene.metadata?.scene_number))
  return Number.isFinite(n) ? n : 0
}

const OBJECT_PROPS: string[] = ['id', 'slug', 'title', 'type', 'metadata', 'created_at', 'modified_at']

export async function getCharacters(): Promise<Character[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.find({ type: 'characters' }).props(OBJECT_PROPS).depth(1)
    const response = (previewToken ? await query.status('any') : await query) as { objects?: Character[] }
    return (response.objects ?? []).sort((a, b) => getCharacterName(a).localeCompare(getCharacterName(b)))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    console.error('Failed to fetch characters', error)
    return []
  }
}

export async function getCharacter(slug: string): Promise<Character | null> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.findOne({ type: 'characters', slug }).props(OBJECT_PROPS).depth(1)
    const response = (previewToken ? await query.status('any') : await query) as { object?: Character }
    return response.object ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    console.error('Failed to fetch character', error)
    return null
  }
}

function sortScenes(scenes: Scene[]): Scene[] {
  return scenes.sort((a, b) => getSceneNumber(a) - getSceneNumber(b))
}

export async function getScenes(): Promise<Scene[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.find({ type: 'scenes' }).props(OBJECT_PROPS).depth(1)
    const response = (previewToken ? await query.status('any') : await query) as { objects?: Scene[] }
    return sortScenes(response.objects ?? [])
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    console.error('Failed to fetch scenes', error)
    return []
  }
}

export async function getScenesForCharacter(characterId: string): Promise<Scene[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'scenes', 'metadata.character': characterId })
      .props(OBJECT_PROPS)
      .depth(1)
    const response = (previewToken ? await query.status('any') : await query) as { objects?: Scene[] }
    return sortScenes(response.objects ?? [])
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    console.error('Failed to fetch character scenes', error)
    return []
  }
}

export function getSceneCharacter(scene: Scene): Character | null {
  const c = scene.metadata?.character
  if (typeof c === 'object' && c !== null && 'slug' in c) return c
  return null
}

export function toStoryFrame(scene: Scene): StoryFrame {
  const character = getSceneCharacter(scene)
  return {
    id: scene.id,
    number: getSceneNumber(scene),
    title: scene.title,
    dialogue: getMetafieldValue(scene.metadata?.dialogue),
    notes: getMetafieldValue(scene.metadata?.animation_notes),
    weather: getWeatherKind(scene.metadata?.weather_effect),
    weatherLabel: getMetafieldValue(scene.metadata?.weather_effect) || 'None',
    backgroundUrl: getImageUrl(scene.metadata?.background_image),
    character: character
      ? {
          name: getCharacterName(character),
          slug: character.slug,
          avatarUrl: getImageUrl(character.metadata?.avatar),
          color: safeColor(getMetafieldValue(character.metadata?.signature_color)),
        }
      : null,
  }
}