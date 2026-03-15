import { NextRequest, NextResponse } from 'next/server'
import { animeAPI } from '@/lib/api/anime'

export async function GET(_req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const data = await animeAPI.getEpisode(params.slug)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
