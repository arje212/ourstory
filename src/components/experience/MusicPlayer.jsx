import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, Volume1, Volume2, VolumeX } from "lucide-react";

/**
 * Floating, persistent music player. Nothing plays until the visitor interacts
 * with the page (startSignal changes after the opening letter is opened).
 */
export default function MusicPlayer({ title, src, startSignal = 0 }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.55);
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = "none";
    const onTime = () => {
      if (audio.duration > 0) setProgress(audio.currentTime / audio.duration);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (src) {
      if (audio.src !== src) audio.src = src;
    } else {
      audio.pause();
      audio.removeAttribute("src");
    }
  }, [src]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !src || !startSignal) return;
    audio.volume = volume;
    audio.play().catch(() => setPlaying(false));
  }, [startSignal, src, volume]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio || !src) return;
    if (audio.paused) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  };

  const seek = (event) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const ratio = Number(event.target.value);
    audio.currentTime = ratio * audio.duration;
    setProgress(ratio);
  };

  const disabled = !src;
  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.45 ? Volume1 : Volume2;

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[248px] rounded-2xl border border-gold/30 bg-warmwhite/95 p-4 shadow-[0_24px_60px_-24px_rgba(84,44,58,0.45)] backdrop-blur"
          >
            <p className="text-[9px] uppercase tracking-[0.28em] text-burgundy/45">
              Now playing
            </p>
            <p className="mt-1.5 font-heading text-lg leading-tight text-burgundy">
              {title || "Our song"}
            </p>
            {disabled ? (
              <p className="mt-3 text-xs leading-relaxed text-burgundy/55">
                Add your song in the studio and it will play right here.
              </p>
            ) : (
              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMuted((value) => !value)}
                  className="text-burgundy/60 transition-colors hover:text-burgundy"
                  aria-label={muted ? "Unmute" : "Mute"}
                >
                  <VolumeIcon className="h-4 w-4" />
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={muted ? 0 : volume}
                  onChange={(event) => {
                    setVolume(Number(event.target.value));
                    setMuted(false);
                  }}
                  aria-label="Volume"
                  className="h-1 w-full cursor-pointer appearance-none rounded-full bg-burgundy/15 accent-[#542C3A]"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3 rounded-full border border-gold/35 bg-warmwhite/92 py-2 pl-2 pr-4 shadow-[0_18px_44px_-20px_rgba(84,44,58,0.5)] backdrop-blur">
        <button
          type="button"
          onClick={toggle}
          disabled={disabled}
          aria-label={playing ? "Pause music" : "Play music"}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-burgundy text-warmwhite transition-transform hover:scale-105 disabled:opacity-40"
        >
          {playing ? (
            <Pause className="h-4 w-4" fill="currentColor" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px]" fill="currentColor" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="min-w-0 text-left"
        >
          <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.22em] text-burgundy/45">
            <Music2 className="h-3 w-3" />
            {disabled ? "No track yet" : playing ? "Playing" : "Our song"}
          </span>
          <span className="mt-0.5 block max-w-[132px] truncate font-heading text-sm text-burgundy">
            {title || "Add our song"}
          </span>
          <span className="mt-1 block h-[2px] w-full overflow-hidden rounded-full bg-burgundy/12">
            <span
              className="block h-full rounded-full bg-gold transition-[width] duration-500"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </span>
        </button>
      </div>

      {!disabled && (
        <input
          type="range"
          min="0"
          max="1"
          step="0.001"
          value={progress}
          onChange={seek}
          aria-label="Seek"
          className="sr-only"
        />
      )}
    </div>
  );
}