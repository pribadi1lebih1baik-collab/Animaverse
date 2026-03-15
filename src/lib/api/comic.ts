// ============================================================
// COMIC API - Sanka Vollerei Comic API
// Docs: https://www.sankavollerei.com/comic
// ============================================================

const BASE = process.env.COMIC_API_BASE || 'https://api.sankavollerei.com'

async function fetchAPI(endpoint: string) {
  const res = await fetch(`${BASE}${endpoint}`, {
    headers: { 'Accept': 'application/json', 'User-Agent': 'AnimaVerse/1.0' },
    next: { revalidate: 300 },
  })
  if (!res.ok) throw new Error(`Comic API error: ${res.status}`)
  return res.json()
}

export const comicAPI = {
  getOngoing: (page = 1) => fetchAPI(`/comic/ongoing?page=${page}`),
  getCompleted: (page = 1) => fetchAPI(`/comic/completed?page=${page}`),
  getPopular: (page = 1) => fetchAPI(`/comic/popular?page=${page}`),
  getLatest: (page = 1) => fetchAPI(`/comic/latest?page=${page}`),
  getDetail: (slug: string) => fetchAPI(`/comic/detail/${slug}`),
  getChapter: (slug: string) => fetchAPI(`/comic/chapter/${slug}`),
  search: (q: string, page = 1) => fetchAPI(`/comic/search?q=${encodeURIComponent(q)}&page=${page}`),
  getGenre: (genre: string, page = 1) => fetchAPI(`/comic/genre/${genre}?page=${page}`),
  getGenres: () => fetchAPI('/comic/genres'),
}
