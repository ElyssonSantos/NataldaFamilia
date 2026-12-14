import { useEffect, useRef, useState } from 'react';
import type { VideoPreviewAsset } from '../data/salesPageData';
import { PauseIcon, PlayIcon } from './Ornaments';

interface VideoPreviewCardProps {
  asset: VideoPreviewAsset;
  className?: string;
  compact?: boolean;
}

export function VideoPreviewCard({
  asset,
  className = '',
  compact = false,
}: VideoPreviewCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasActivated, setHasActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Pausa o vídeo automaticamente ao sair da área visível (economia de bateria/CPU em celulares)
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasActivated || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [hasActivated]);

  const togglePlayback = async () => {
    if (hasError) return;
    if (!hasActivated) {
      setHasActivated(true);
      requestAnimationFrame(async () => {
        try {
          await videoRef.current?.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      });
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={[
        'cream-card flex flex-col overflow-hidden rounded-2xl border-2 border-[#FFC94A]/45',
        className,
      ].join(' ')}
    >
      <div
        className="relative w-full overflow-hidden bg-[#032719]"
        style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
      >
        <img
          src={asset.posterSrc}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />

        {hasActivated && !hasError && (
          <video
            ref={videoRef}
            src={asset.videoSrc}
            poster={asset.posterSrc}
            width={asset.width}
            height={asset.height}
            playsInline
            muted
            loop
            preload="none"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              setHasError(true);
              setIsPlaying(false);
            }}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        )}

        {!hasError ? (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={
              isPlaying
                ? `Pausar vídeo: ${asset.title}`
                : `Assistir vídeo: ${asset.title}`
            }
            className={[
              'pressable absolute inset-0 flex h-full w-full flex-col justify-end bg-gradient-to-t from-[#032719]/80 via-transparent to-transparent p-3 text-left transition-opacity duration-200',
              isPlaying ? 'opacity-0 hover:opacity-100 focus-visible:opacity-100' : 'opacity-100',
            ].join(' ')}
          >
            <span className="inline-flex min-h-[44px] max-w-full items-center gap-1.5 rounded-full border border-[#FFC94A]/70 bg-[#032719]/92 px-3 py-1.5 text-[0.8125rem] font-bold text-[#FFF1D2] shadow-lg backdrop-blur-xs sm:px-3.5 sm:text-[0.875rem]">
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
              <span className="truncate">{isPlaying ? 'Pausar' : asset.durationHint}</span>
            </span>
          </button>
        ) : (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-xl bg-[#032719]/90 px-3 py-2 text-[0.875rem] font-semibold text-[#FFF1D2]">
            Prévia disponível acima
          </div>
        )}
      </div>

      {!compact && (
        <div className="flex flex-1 flex-col gap-1.5 p-4">
          <h3 className="font-['Baloo_2'] text-[1.15rem] font-extrabold leading-snug text-[#063B23]">
            {asset.title}
          </h3>
          <p className="text-[1rem] leading-relaxed text-[#032719]/85">{asset.description}</p>
        </div>
      )}
    </div>
  );
}
