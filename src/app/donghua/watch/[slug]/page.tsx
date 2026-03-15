'use client'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import VideoPlayer from '@/components/player/VideoPlayer'
import { Skeleton } from '@/components/ui/LoadingSkeleton'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'

export default function WatchDonghuaPage() {
  const { slug } = useParams<{ slug: string }>()
  const { user } = useAuth()

  const { data: episodeData, isLoading } = useQuery({
    queryKey: ['donghua-episode', slug],
    queryFn: () => fetch(`/api/donghua/episode/${slug}`).then(r => r.json()),
    enabled: !!slug,
  })

  useEffect(() => {
    if (!user || !episodeData) return
    fetch('/api/user/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content_id: episodeData.donghua_slug || slug,
        content_type: 'donghua',
        episode_id: slug,
        episode_number: episodeData.episode_number || 0,
        title: episodeData.title || '',
        poster: episodeData.poster || '',
        progress_seconds: 0, duration_seconds: 1440, completed: false,
      }),
    }).catch(() => {})
  }, [user, episodeData, slug])

  if (isLoading) return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <Skeleton className="w-full aspect-video rounded-xl mb-4" />
    </div>
  )

  const sources = episodeData?.streams || episodeData?.sources || (episodeData?.stream_url ? [{ quality: 'HD', url: episodeData.stream_url }] : [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      {episodeData?.donghua_slug && (
        <Link href={`/donghua/${episodeData.donghua_slug}`} className="flex items-center gap-2 text-text-muted hover:text-text-primary text-sm mb-4 w-fit transition-colors">
          <ArrowLeft size={16} /> Kembali
        </Link>
      )}
      <h1 className="text-xl font-bold text-text-primary mb-1">{episodeData?.title || 'Memuat...'}</h1>
      {episodeData?.episode_number && <p className="text-text-muted text-sm mb-4">Episode {episodeData.episode_number}</p>}
      <VideoPlayer
        sources={sources.filter((s: Record<string, unknown>) => s.url)}
        title={episodeData?.title || ''}
      />
    </div>
  )
}
