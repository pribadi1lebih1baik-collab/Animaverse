import { NextRequest, NextResponse } from 'next/server'
import { donghuaAPI } from '@/lib/api/donghua'

export async function GET(_req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const data = await donghuaAPI.getEpisode(params.slug)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
