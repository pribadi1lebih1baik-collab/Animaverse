'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Play, Star, Bookmark, BookmarkCheck, Plus, List, Clock } from 'lucide-react'
import { DetailPageSkeleton } from '@/components/ui/LoadingSkeleton'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'
import EpisodeList from '@/components/player/EpisodeList'
import { useAuth } from '@/hooks/useAuth'
import { useWatchlist } from '@/hooks/useWatchlist'
import toast from 'react-hot-toast'

export default function AnimeDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { isAuthenticated } = useAuth()
  const { watchlistItem, upsertMutation, isInWatchlist } = useWatchlist(slug, 'anime')

  const { data, isLoading } = useQuery({
    queryKey: ['anime-detail', slug],
    queryFn: () => fetch(`/api/anime/${slug}`).then(r => r.json()),
    enabled: !!slug,
  })

  const { data: reviews } = useQuery({
    queryKey: ['reviews', slug, 'anime'],
    queryFn: () => fetch(`/api/user/reviews?content_id=${slug}&content_type=anime`).then(r => r.json()),
    enabled: !!slug,
  })

  if (isLoading) return <DetailPageSkeleton />
  if (!data || data.error) return (
    <div className="flex items-center justify-center min-h-96 text-text-muted">
      Konten tidak ditemukan atau API belum dikonfigurasi
    </div>
  )

  const anime = data.anime || data.detail || data
  const episodes = data.episodes || anime.episode_list || []
  const firstEp = episodes[episodes.length - 1] || episodes[0]

  const handleWatchlist = () => {
    if (!isAuthenticated) { toast.error('Login dulu untuk menambah watchlist'); return }
    upsertMutation.mutate({
      content_id: slug,
      content_type: 'anime',
      title: String(anime.title || ''),
      poster: String(anime.poster || anime.cover || ''),
      status: 'plan_to_watch',
    })
    toast.success(isInWatchlist ? 'Diperbarui!' : 'Ditambahkan ke watchlist!')
  }

  const avgRating = reviews?.length > 0
    ? (reviews.reduce((s: number, r: Record<string, unknown>) => s + (Number(r.score) || 0), 0) / reviews.length).toFixed(1)
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="relative mb-8">
        {anime.poster && (
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <Image src={anime.poster || anime.cover} alt="" fill className="object-cover opacity-20 blur-xl scale-110" />
          </div>
        )}
        <div className="relative flex flex-col md:flex-row gap-8 p-6">
          {/* Cover */}
          <div className="flex-shrink-0">
            <div className="w-48 md:w-56 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl mx-auto md:mx-0">
              <Image src={anime.poster || anime.cover || '/placeholder-cover.jpg'} alt={String(anime.title || '')}
                width={224} height={336} className="object-cover w-full h-full" />
            </div>
          </div>
          {/* Info */}
          <div className="flex-1">
            <h1 className="text-2xl md:text-4xl font-display font-black text-text-primary mb-2">
              {anime.title}
            </h1>
            {anime.title_english && anime.title_english !== anime.title && (
              <p className="text-text-muted mb-3">{anime.title_english}</p>
            )}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {anime.status && <Badge variant={anime.status === 'ongoing' ? 'success' : 'info'}>{anime.status}</Badge>}
              {anime.type && <Badge>{anime.type}</Badge>}
              {(anime.rating || avgRating) && (
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star size={14} className="fill-yellow-400" />
                  <span className="text-sm font-semibold">{avgRating || anime.rating}</span>
                </div>
              )}
              {anime.year && <Badge>{anime.year}</Badge>}
              {anime.episodes_count && <Badge>{anime.episodes_count} Ep</Badge>}
            </div>
            {anime.genres && anime.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {anime.genres.map((g: string) => (
                  <span key={g} className="px-3 py-1 rounded-full text-xs bg-accent-primary/15 text-accent-primary border border-accent-primary/30">{g}</span>
                ))}
              </div>
            )}
            {anime.synopsis && (
              <p className="text-text-secondary text-sm leading-relaxed mb-6 max-w-2xl line-clamp-4">
                {anime.synopsis}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              {firstEp && (
                <Link href={`/anime/watch/${firstEp.slug || firstEp.id}`}
                  className="flex items-center gap-2 px-6 py-3 bg-accent-primary hover:bg-accent-secondary text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-accent-primary/30 hover:-translate-y-0.5">
                  <Play size={18} className="fill-white" /> Tonton Sekarang
                </Link>
              )}
              <button onClick={handleWatchlist}
                className="flex items-center gap-2 px-5 py-3 bg-bg-secondary hover:bg-bg-tertiary border border-border text-text-primary font-medium rounded-xl transition-all">
                {isInWatchlist ? <BookmarkCheck size={18} className="text-accent-primary" /> : <Bookmark size={18} />}
                {isInWatchlist ? 'Di Watchlist' : 'Tambah Watchlist'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Episode List */}
      {episodes.length > 0 && (
        <div className="mb-8">
          <EpisodeList episodes={episodes} animeSlug={slug} type="anime" />
        </div>
      )}

      {/* Reviews */}
      {reviews && reviews.length > 0 && (
        <div className="bg-bg-secondary rounded-xl border border-border p-6">
          <h3 className="font-bold text-text-primary mb-4">Ulasan Pengguna ({reviews.length})</h3>
          <div className="space-y-4">
            {reviews.slice(0, 5).map((r: Record<string, unknown>) => (
              <div key={String(r.id)} className="flex gap-3 pb-4 border-b border-border last:border-0">
                <div className="w-8 h-8 rounded-full bg-accent-primary/20 flex items-center justify-center text-xs font-bold text-accent-primary flex-shrink-0">
                  {String((r.profiles as Record<string, unknown>)?.username || 'U')[0]?.toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-text-primary">
                      {String((r.profiles as Record<string, unknown>)?.username || 'User')}
                    </span>
                    <StarRating value={Number(r.score)} readonly size={12} />
                  </div>
                  {r.body && <p className="text-sm text-text-secondary">{String(r.body)}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
