import { NextRequest, NextResponse } from 'next/server'
import { comicAPI } from '@/lib/api/comic'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type') || 'latest'
  const page = parseInt(searchParams.get('page') || '1')
  try {
    let data
    if (type === 'ongoing') data = await comicAPI.getOngoing(page)
    else if (type === 'completed') data = await comicAPI.getCompleted(page)
    else if (type === 'popular') data = await comicAPI.getPopular(page)
    else data = await comicAPI.getLatest(page)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
