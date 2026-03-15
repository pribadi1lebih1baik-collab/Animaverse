import { NextRequest, NextResponse } from 'next/server'
import { comicAPI } from '@/lib/api/comic'

export async function GET(_req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const data = await comicAPI.getChapter(params.slug)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
