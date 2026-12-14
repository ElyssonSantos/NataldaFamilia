import { useRef, useState } from 'react';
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasActivated, setHasActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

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
      className={[
        'paper-card flex flex-col overflow-hidden rounded-2xl border border-[#0B2B1D]/12',
        className,
      ].join(' ')}
    >
      <div
        className="relative w-full overflow-hidden bg-[#0B2B1D]/8"
        style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
      >
        {/* Imagem estática sempre disponível mesmo antes do toque ou se o vídeo falhar */}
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
            preload="metadata"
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
                ? `Pausar demonstração: ${asset.title}`
                : `Reproduzir demonstração: ${asset.title}`
            }
            className={[
              'pressable absolute inset-0 flex h-full w-full flex-col justify-end bg-gradient-to-t from-[#071E14]/70 via-transparent to-transparent p-3 text-left transition-opacity duration-200',
              isPlaying ? 'opacity-0 hover:opacity-100 focus-visible:opacity-100' : 'opacity-100',
            ].join(' ')}
          >
            <span className="inline-flex min-h-[44px] w-fit items-center gap-2 whitespace-nowrap rounded-full border border-[#FFFDF8]/30 bg-[#092217]/90 px-3.5 py-2 text-[0.875rem] font-semibold text-[#FFFDF8] shadow-lg backdrop-blur-xs">
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
              <span>{isPlaying ? 'Pausar vídeo' : asset.durationHint}</span>
            </span>
          </button>
        ) : (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-xl bg-[#092217]/88 px-3 py-2 text-[0.875rem] font-medium text-[#FAF4E4]">
            Prévia estática do material disponível
          </div>
        )}
      </div>

      {!compact && (
        <div className="flex flex-1 flex-col gap-1.5 p-4">
          <h3 className="font-display text-[1.125rem] font-bold leading-snug text-[#0B2B1D]">
            {asset.title}
          </h3>
          <p className="text-[1rem] leading-relaxed text-[#2B4537]">{asset.description}</p>
        </div>
      )}
    </div>
  );
}
