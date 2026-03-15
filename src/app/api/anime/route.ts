import { NextRequest, NextResponse } from 'next/server'
import { animeAPI } from '@/lib/api/anime'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type') || 'ongoing'
  const page = parseInt(searchParams.get('page') || '1')
  try {
    let data
    if (type === 'ongoing') data = await animeAPI.getOngoing(page)
    else if (type === 'completed') data = await animeAPI.getCompleted(page)
    else if (type === 'popular') data = await animeAPI.getPopular(page)
    else if (type === 'movies') data = await animeAPI.getMovies(page)
    else if (type === 'trending') data = await animeAPI.getTrending()
    else if (type === 'schedule') data = await animeAPI.getSchedule()
    else data = await animeAPI.getOngoing(page)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
