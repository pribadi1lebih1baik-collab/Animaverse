import { NextRequest, NextResponse } from 'next/server'
import { animeAPI } from '@/lib/api/anime'
import { mangaAPI, parseMangaFromAPI } from '@/lib/api/manga'
import { comicAPI } from '@/lib/api/comic'

export async function GET(req: NextRequest) {
  const q = new URL(req.url).searchParams.get('q') || ''
  const type = new URL(req.url).searchParams.get('type') || 'all'

  if (!q.trim()) return NextResponse.json({ anime: [], manga: [], comic: [] })

  try {
    const results: Record<string, unknown[]> = { anime: [], manga: [], comic: [] }

    if (type === 'all' || type === 'anime') {
      try {
        const a = await animeAPI.search(q)
        results.anime = a.data || a.animeList || a.results || []
      } catch {}
    }

    if (type === 'all' || type === 'manga') {
      try {
        const m = await mangaAPI.search(q)
        results.manga = (m.data || []).map(parseMangaFromAPI)
      } catch {}
    }

    if (type === 'all' || type === 'comic') {
      try {
        const c = await comicAPI.search(q)
        results.comic = c.data || c.comicList || c.results || []
      } catch {}
    }

    return NextResponse.json(results)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
