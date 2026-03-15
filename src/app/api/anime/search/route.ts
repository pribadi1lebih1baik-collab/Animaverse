import { NextRequest, NextResponse } from 'next/server'
import { animeAPI } from '@/lib/api/anime'

export async function GET(req: NextRequest) {
  const q = new URL(req.url).searchParams.get('q') || ''
  const page = parseInt(new URL(req.url).searchParams.get('page') || '1')
  try {
    const data = await animeAPI.search(q, page)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
