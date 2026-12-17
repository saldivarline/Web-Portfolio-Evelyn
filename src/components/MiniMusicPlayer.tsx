import { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { iconMusic, iconMusicWebp } from '../assets';

/**
 * Playful Y2K Mini Music Player Widget ("evelyn_player.exe").
 * Synthesizes a soft optional chime on play/track switch using Web Audio API
 * so there are zero external audio dependencies or broken links.
 */
export function MiniMusicPlayer() {
  const tracks = portfolioData.playlist;
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const currentTrack = tracks[trackIndex];

  const playSoftNote = (freqHz: number) => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqHz, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } catch {
      // Ignore if browser blocks audio context
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const handleTogglePlay = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (nextState) {
      playSoftNote(currentTrack.freqHz);
    }
  };

  const handleSwitchTrack = (delta: number) => {
    const nextIdx = (trackIndex + delta + tracks.length) % tracks.length;
    setTrackIndex(nextIdx);
    if (isPlaying) {
      playSoftNote(tracks[nextIdx].freqHz);
    }
  };

  return (
    <div className="rounded-xl border-2 border-plum-900 bg-peach-100 p-3 shadow-[3px_3px_0px_#3B1D5A]">
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-plum-900/25 pb-1.5">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-plum-900">
          <picture className="shrink-0">
            <source srcSet={iconMusicWebp} type="image/webp" />
            <img
              src={iconMusic}
              alt=""
              aria-hidden="true"
              width={20}
              height={18}
              loading="lazy"
              decoding="async"
              className="h-4.5 w-auto object-contain"
            />
          </picture>
          <span>evelyn_player.exe</span>
        </div>
        <span className="rounded border border-plum-900 bg-lavender-300 px-1.5 py-0.5 font-mono text-[10px] font-medium text-plum-900">
          {currentTrack.bpm}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-nowrap sm:gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-xs font-medium text-plum-900">
            {currentTrack.title}
          </p>
          <p className="truncate text-[11px] text-plum-900/80">
            {currentTrack.artist} • {isPlaying ? 'Playing' : 'Paused'}
          </p>
        </div>

        {/* Equalizer bars */}
        <div aria-hidden="true" className="hidden h-6 items-end gap-1 sm:flex">
          {[10, 18, 13, 21].map((barHeight, idx) => (
            <span
              key={idx}
              style={{
                height: isPlaying ? `${barHeight}px` : '6px',
                transition: `height ${180 + idx * 70}ms ease`,
              }}
              className={`w-1.5 rounded-t border border-plum-900 ${
                idx % 2 === 0 ? 'bg-coral-400' : 'bg-lavender-300'
              } ${isPlaying ? 'animate-pulse' : ''}`}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => handleSwitchTrack(-1)}
            aria-label="Previous track"
            className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-plum-900 bg-surface text-plum-900 hover:bg-peach-200"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause mini player' : 'Play mini player'}
            className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-plum-900 bg-coral-400 text-plum-900 hover:bg-coral-300"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTrack(1)}
            aria-label="Next track"
            className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-plum-900 bg-surface text-plum-900 hover:bg-peach-200"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
