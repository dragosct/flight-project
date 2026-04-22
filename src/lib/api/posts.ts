import type { RawPost } from '@/lib/domain/flight'
import { apiFetch } from './client'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

export function isRawPost(value: unknown): value is RawPost {
  if (value === null || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return (
    typeof v.id === 'number' &&
    typeof v.userId === 'number' &&
    typeof v.title === 'string'
  )
}

export async function fetchPosts(signal?: AbortSignal): Promise<RawPost[]> {
  const data = await apiFetch(POSTS_URL, signal)
  if (!Array.isArray(data)) {
    throw new Error('Expected an array of posts')
  }

  const valid: RawPost[] = []
  for (const item of data) {
    if (isRawPost(item)) {
      valid.push(item)
      continue
    }
    if (import.meta.env.DEV) {
      console.warn('Skipping malformed post:', item)
    }
  }
  return valid
}
