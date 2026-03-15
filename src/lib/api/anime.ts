// ============================================================
// ANIME API - Proxy via Sanka Vollerei Anime API
// Docs: https://www.sankavollerei.com/anime/
// ============================================================

const BASE = process.env.ANIME_API_BASE || 'https://api.sankavollerei.com'

async function fetchAPI(endpoint: string) {
  const res = await fetch(`${BASE}${endpoint}`, {
    headers: { 'Accept': 'application/json', 'User-Agent': 'AnimaVerse/1.0' },
    next: { revalidate: 300 }, // 5 min cache
  })
  if (!res.ok) throw new Error(`Anime API error: ${res.status} ${endpoint}`)
  return res.json()
}

export const animeAPI = {
  getOngoing: (page = 1) => fetchAPI(`/anime/ongoing?page=${page}`),
  getCompleted: (page = 1) => fetchAPI(`/anime/completed?page=${page}`),
  getMovies: (page = 1) => fetchAPI(`/anime/movies?page=${page}`),
  getTrending: () => fetchAPI('/anime/trending'),
  getPopular: (page = 1) => fetchAPI(`/anime/popular?page=${page}`),
  getSchedule: () => fetchAPI('/anime/schedule'),
  getDetail: (slug: string) => fetchAPI(`/anime/detail/${slug}`),
  getEpisode: (slug: string) => fetchAPI(`/anime/episode/${slug}`),
  search: (q: string, page = 1) => fetchAPI(`/anime/search?q=${encodeURIComponent(q)}&page=${page}`),
  getGenre: (genre: string, page = 1) => fetchAPI(`/anime/genre/${genre}?page=${page}`),
  getGenres: () => fetchAPI('/anime/genres'),
}
