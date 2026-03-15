'use client'
import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipForward, SkipBack, Loader } from 'lucide-react'
import { cn, formatDuration } from '@/lib/utils'

interface StreamSource {
  quality: string
  url: string
  provider?: string
}

interface VideoPlayerProps {
  sources: StreamSource[]
  title: string
  onNext?: () => void
  onPrev?: () => void
  onProgress?: (seconds: number, duration: number) => void
  initialProgress?: number
  hasNext?: boolean
  hasPrev?: boolean
}

export default function VideoPlayer({ sources, title, onNext, onPrev, onProgress, initialProgress = 0, hasNext, hasPrev }: VideoPlayerProps) {
  const [selectedSource, setSelectedSource] = useState(sources[0])
  const [isIframe, setIsIframe] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [showQuality, setShowQuality] = useState(false)
  const controlsTimer = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (sources.length > 0) {
      const src = sources[0]
      const url = src.url || ''
      // Check if URL is streamable directly or needs iframe
      const isStream = url.includes('.m3u8') || url.includes('.mp4')
      setIsIframe(!isStream)
      setSelectedSource(src)
      setIsLoading(true)
    }
  }, [sources])

  const handleMouseMove = () => {
    setShowControls(true)
    clearTimeout(controlsTimer.current)
    controlsTimer.current = setTimeout(() => setShowControls(false), 3000)
  }

  if (!sources || sources.length === 0) {
    return (
      <div className="w-full aspect-video bg-black flex items-center justify-center rounded-xl">
        <p className="text-text-muted">Sumber video tidak tersedia</p>
      </div>
    )
  }

  return (
    <div className="w-full rounded-xl overflow-hidden bg-black group" onMouseMove={handleMouseMove}>
      {/* Title Bar */}
      <div className={cn(
        'px-4 py-2 bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 right-0 z-10 transition-opacity duration-300',
        showControls ? 'opacity-100' : 'opacity-0'
      )}>
        <p className="text-white text-sm font-medium truncate">{title}</p>
      </div>

      {/* Video Container */}
      <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
            <div className="flex flex-col items-center gap-3">
              <Loader className="w-10 h-10 text-accent-primary animate-spin" />
              <p className="text-text-muted text-sm">Memuat video...</p>
            </div>
          </div>
        )}
        {isIframe ? (
          <iframe
            src={selectedSource?.url}
            className="absolute inset-0 w-full h-full"
            allowFullScreen
            allow="autoplay; fullscreen"
            onLoad={() => setIsLoading(false)}
          />
        ) : (
          <video
            className="absolute inset-0 w-full h-full"
            src={selectedSource?.url}
            controls
            autoPlay
            onLoadedData={() => setIsLoading(false)}
          />
        )}
      </div>

      {/* Source Selector */}
      <div className="bg-bg-secondary px-4 py-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-text-muted text-xs font-medium uppercase tracking-wide">Server:</span>
          {sources.map((src, i) => (
            <button key={i}
              onClick={() => { setSelectedSource(src); setIsLoading(true) }}
              className={cn(
                'px-3 py-1 rounded-lg text-xs font-medium transition-all',
                selectedSource?.url === src.url
                  ? 'bg-accent-primary text-white'
                  : 'bg-bg-tertiary text-text-secondary hover:text-text-primary hover:bg-border'
              )}>
              {src.provider || `Server ${i + 1}`} {src.quality && `(${src.quality})`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {hasPrev && (
            <button onClick={onPrev} className="flex items-center gap-1.5 px-3 py-1 bg-bg-tertiary hover:bg-border rounded-lg text-xs text-text-secondary hover:text-text-primary transition-colors">
              <SkipBack size={13} /> Prev
            </button>
          )}
          {hasNext && (
            <button onClick={onNext} className="flex items-center gap-1.5 px-3 py-1 bg-accent-primary hover:bg-accent-secondary rounded-lg text-xs text-white transition-colors">
              Next <SkipForward size={13} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
