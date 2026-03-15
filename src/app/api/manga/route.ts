import { NextRequest, NextResponse } from 'next/server'
import { mangaAPI, parseMangaFromAPI } from '@/lib/api/manga'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const limit = parseInt(searchParams.get('limit') || '20')
  const offset = parseInt(searchParams.get('offset') || '0')
  const status = searchParams.get('status')
  const order = searchParams.get('order') || 'followedCount'

  try {
    const data = await mangaAPI.getList({
      limit, offset,
      status: status ? [status] : undefined,
      order: { [order]: 'desc' },
    })
    const items = (data.data || []).map(parseMangaFromAPI)
    return NextResponse.json({ data: items, total: data.total, limit: data.limit, offset: data.offset })
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
