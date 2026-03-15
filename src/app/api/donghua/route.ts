import { NextRequest, NextResponse } from 'next/server'
import { donghuaAPI } from '@/lib/api/donghua'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type') || 'ongoing'
  const page = parseInt(searchParams.get('page') || '1')
  try {
    let data
    if (type === 'ongoing') data = await donghuaAPI.getOngoing(page)
    else if (type === 'completed') data = await donghuaAPI.getCompleted(page)
    else if (type === 'home') data = await donghuaAPI.getHome()
    else data = await donghuaAPI.getOngoing(page)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
