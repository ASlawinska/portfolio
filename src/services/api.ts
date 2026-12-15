
const API_URL = import.meta.env.VITE_API_URL ?? ''

export async function getData<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`)

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }

    return (await response.json()) as T
  } catch (error) {
    console.error('API error:', error)
    throw error
  }
}
