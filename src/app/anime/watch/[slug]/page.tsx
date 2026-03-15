'use client'
import { useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'next/navigation'
import VideoPlayer from '@/components/player/VideoPlayer'
import EpisodeList from '@/components/player/EpisodeList'
import { Skeleton } from '@/components/ui/LoadingSkeleton'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'

export default function WatchAnimePage() {
  const { slug } = useParams<{ slug: string }>()
  const { user } = useAuth()

  const { data: episodeData, isLoading } = useQuery({
    queryKey: ['anime-episode', slug],
    queryFn: () => fetch(`/api/anime/episode/${slug}`).then(r => r.json()),
    enabled: !!slug,
  })

  // Save to watch history
  useEffect(() => {
    if (!user || !episodeData) return
    fetch('/api/user/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content_id: episodeData.anime_slug || slug,
        content_type: 'anime',
        episode_id: slug,
        episode_number: episodeData.episode_number || 0,
        title: episodeData.title || episodeData.anime_title || 'Unknown',
        poster: episodeData.poster || '',
        progress_seconds: 0,
        duration_seconds: 1440,
        completed: false,
      }),
    }).catch(() => {})
  }, [user, episodeData, slug])

  const animeSlug = episodeData?.anime_slug || episodeData?.anime_id || ''

  const { data: animeDetail } = useQuery({
    queryKey: ['anime-detail', animeSlug],
    queryFn: () => fetch(`/api/anime/${animeSlug}`).then(r => r.json()),
    enabled: !!animeSlug,
  })

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-4">
        <Skeleton className="w-full aspect-video rounded-xl mb-4" />
        <Skeleton className="h-8 w-3/4 mb-2" />
        <Skeleton className="h-5 w-1/2" />
      </div>
    )
  }

  const streams = episodeData?.streams || episodeData?.sources || []
  const sources = streams.length > 0 ? streams : [{ quality: 'HD', url: episodeData?.stream_url || '', provider: 'Default' }]
  const episodes = animeDetail?.episodes || animeDetail?.anime?.episode_list || []
  const currentIndex = episodes.findIndex((ep: Record<string, unknown>) => ep.slug === slug || ep.id === slug)
  const prevEp = currentIndex > 0 ? episodes[currentIndex - 1] : null
  const nextEp = currentIndex < episodes.length - 1 ? episodes[currentIndex + 1] : null

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      {/* Back link */}
      {animeSlug && (
        <Link href={`/anime/${animeSlug}`} className="flex items-center gap-2 text-text-muted hover:text-text-primary text-sm mb-4 w-fit transition-colors">
          <ArrowLeft size={16} /> Kembali ke Detail
        </Link>
      )}

      {/* Title */}
      <div className="mb-4">
        <h1 className="text-xl font-bold text-text-primary">
          {episodeData?.title || episodeData?.anime_title || 'Loading...'}
        </h1>
        {episodeData?.episode_number && (
          <p className="text-text-muted text-sm">Episode {episodeData.episode_number}</p>
        )}
      </div>

      {/* Player */}
      <VideoPlayer
        sources={sources.filter((s: Record<string, unknown>) => s.url)}
        title={`${episodeData?.anime_title || ''} - ${episodeData?.title || ''}`}
        onNext={nextEp ? () => window.location.href = `/anime/watch/${nextEp.slug || nextEp.id}` : undefined}
        onPrev={prevEp ? () => window.location.href = `/anime/watch/${prevEp.slug || prevEp.id}` : undefined}
        hasNext={!!nextEp}
        hasPrev={!!prevEp}
      />

      {/* Episode List */}
      {episodes.length > 0 && (
        <div className="mt-6">
          <EpisodeList
            episodes={episodes}
            currentSlug={slug}
            animeSlug={animeSlug}
            type="anime"
          />
        </div>
      )}
    </div>
  )
}
