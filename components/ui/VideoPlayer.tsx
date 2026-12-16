"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Expand, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { Media } from "@/content/site";
import { usePoster, vimeoEmbed, youtubeEmbed } from "@/lib/media";
import { Artwork } from "./Artwork";
import { Thumb } from "./Thumb";

const fmt = (s: number) => {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

/**
 * One player for every video on the site.
 *  - Before play: preview loop (muted) → poster → YouTube thumbnail → generated art.
 *  - File videos get custom controls (play/pause, scrub, time, mute, fullscreen).
 *  - YouTube videos load the YouTube player on click (YouTube's own controls).
 *  - Nothing heavy loads until someone presses play. Audio never autoplays.
 *  - Only one video plays at a time: starting one stops every other player.
 *  - `onExpand` adds a full-window button (top-right) that stops this player and
 *    calls back, e.g. to open the full-window viewer.
 */

/** Ask every player on the page to stop (except the one with `except` id). */
export function stopAllVideos(except?: string) {
  window.dispatchEvent(new CustomEvent("video:play", { detail: except ?? "" }));
}
export function VideoPlayer({
  media,
  title,
  vertical = false,
  className = "",
  sizes = "100vw",
  placeholderNote = "Video coming soon",
  autoStart = false,
  onExpand,
}: {
  media: Media;
  title: string;
  vertical?: boolean;
  className?: string;
  sizes?: string;
  placeholderNote?: string;
  /** Start playing as soon as it mounts (used by the full-window viewer). */
  autoStart?: boolean;
  /** Shows a full-window button; called after this player stops. */
  onExpand?: () => void;
}) {
  const uid = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [started, setStarted] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [full, setFull] = useState(false);
  const [idle, setIdle] = useState(false);

  const v = media.video;
  const isYT = v?.type === "youtube" && !!v.id;
  const isVimeo = v?.type === "vimeo" && !!v.id;
  const isFile = v?.type === "file" && !!(v.mp4 || v.webm);
  const playable = isYT || isVimeo || isFile;
  /** A still image (a render or frame): `poster` set but no `video`. Shown as a picture, not a player. */
  const isStill = !playable && !!media.poster;
  const poster = usePoster(media);
  const hasPreview = !!(media.preview?.mp4 || media.preview?.webm);

  const start = useCallback(() => {
    if (!playable) return;
    stopAllVideos(uid);
    setStarted(true);
    setLoading(isFile);
  }, [playable, isFile, uid]);

  // Stop when another player starts (or when everything is asked to stop).
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail === uid) return;
      vid.current?.pause();
      setStarted(false);
      setPlaying(false);
      setLoading(false);
    };
    window.addEventListener("video:play", onOther);
    return () => window.removeEventListener("video:play", onOther);
  }, [uid]);

  useEffect(() => {
    if (autoStart) start();
  }, [autoStart, start]);

  const toggle = useCallback(() => {
    const el = vid.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {}); else el.pause();
  }, []);

  const wake = useCallback(() => {
    setIdle(false);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setIdle(true), 2600);
  }, []);

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => { document.removeEventListener("fullscreenchange", onFs); if (hideTimer.current) clearTimeout(hideTimer.current); };
  }, []);

  const fullscreen = () => {
    const el = wrap.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    const video = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); return; }
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el?.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else video?.webkitEnterFullscreen?.(); // iPhone
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!isFile || !started) return;
    if (e.key === " " || e.key === "k") { e.preventDefault(); toggle(); }
    if (e.key === "m") setMuted((m) => !m);
    if (e.key === "f") fullscreen();
    if (e.key === "ArrowRight" && vid.current) vid.current.currentTime += 5;
    if (e.key === "ArrowLeft" && vid.current) vid.current.currentTime -= 5;
  };

  return (
    <div
      ref={wrap}
      onPointerMove={wake}
      onKeyDown={onKey}
      className={`group/player relative overflow-hidden bg-black ${vertical ? "aspect-[9/16]" : "aspect-video"} ${className}`}
    >
      {/* ── Before play ── */}
      {!started && (
        <button
          type="button"
          onClick={isStill ? () => onExpand?.() : start}
          aria-label={playable ? `Play ${title}` : isStill ? (onExpand ? `Open ${title} full window` : title) : `${title}: ${placeholderNote}`}
          data-cursor={playable ? "Play" : isStill && onExpand ? "View" : undefined}
          className={`absolute inset-0 block h-full w-full ${playable || (isStill && onExpand) ? "" : "cursor-default"}`}
        >
          {hasPreview ? (
            <video autoPlay muted loop playsInline preload="metadata" poster={poster} className="absolute inset-0 h-full w-full object-cover">
              {media.preview?.webm && <source src={media.preview.webm} type="video/webm" />}
              {media.preview?.mp4 && <source src={media.preview.mp4} type="video/mp4" />}
            </video>
          ) : poster && !thumbFailed ? (
            <Thumb src={poster} sizes={sizes} onFail={() => setThumbFailed(true)} />
          ) : (
            <Artwork {...media.art} />
          )}
          {!isStill && <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/20" />}
          {!isStill && <span className={`absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-all duration-500 ease-[var(--ease-expo)] md:h-24 md:w-24 ${playable ? "group-hover/player:scale-110 group-hover/player:border-acid group-hover/player:bg-acid group-hover/player:text-on-acid" : "opacity-40"}`}>
            <Play className="size-7 translate-x-0.5" strokeWidth={1.5} fill="currentColor" />
          </span>}
          {!playable && !isStill && (
            <span className="label absolute inset-x-0 bottom-5 text-center text-white/75">{placeholderNote}</span>
          )}
        </button>
      )}

      {/* ── YouTube ── */}
      {started && isYT && v?.type === "youtube" && (
        <iframe
          src={youtubeEmbed(v.id)}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      )}

      {/* ── Vimeo ── */}
      {started && isVimeo && v?.type === "vimeo" && (
        <iframe
          src={vimeoEmbed(v.id, v.hash)}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      )}

      {/* ── File with custom controls ── */}
      {started && isFile && v?.type === "file" && (
        <>
          <video
            ref={vid}
            autoPlay
            playsInline
            muted={muted}
            poster={poster}
            preload="auto"
            onClick={toggle}
            onPlay={() => { setPlaying(true); wake(); }}
            onPause={() => { setPlaying(false); setIdle(false); }}
            onWaiting={() => setLoading(true)}
            onCanPlay={() => setLoading(false)}
            onPlaying={() => setLoading(false)}
            onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onEnded={() => setIdle(false)}
            className="absolute inset-0 h-full w-full object-contain"
          >
            {v.webm && <source src={v.webm} type="video/webm" />}
            {v.mp4 && <source src={v.mp4} type="video/mp4" />}
          </video>

          {loading && (
            <span className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/20 border-t-acid [animation:spin_0.8s_linear_infinite]" role="status" aria-label="Loading video" />
          )}

          {!playing && !loading && (
            <button type="button" onClick={toggle} aria-label="Play" className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-acid text-on-acid">
              <Play className="size-7 translate-x-0.5" strokeWidth={1.5} fill="currentColor" />
            </button>
          )}

          <div
            className={`absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-white transition-opacity duration-500 md:gap-4 md:px-5 ${
              idle && playing ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:text-acid">
              {playing ? <Pause className="size-4" fill="currentColor" /> : <Play className="size-4" fill="currentColor" />}
            </button>
            <span className="label shrink-0 tabular-nums text-white/80">{fmt(time)} / {fmt(dur)}</span>
            <input
              type="range"
              min={0}
              max={dur || 0}
              step={0.1}
              value={time}
              onChange={(e) => { if (vid.current) vid.current.currentTime = Number(e.target.value); }}
              aria-label="Seek"
              className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[var(--color-acid)] [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-acid"
              style={{ background: `linear-gradient(to right, var(--color-acid) ${dur ? (time / dur) * 100 : 0}%, rgba(255,255,255,.2) 0)` }}
            />
            <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:text-acid">
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
            <button type="button" onClick={fullscreen} aria-label={full ? "Exit fullscreen" : "Fullscreen"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:text-acid">
              {full ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
            </button>
          </div>
        </>
      )}
      {onExpand && (playable || isStill) && (
        <button
          type="button"
          onClick={() => { stopAllVideos(); onExpand(); }}
          aria-label={`Open ${title} full window`}
          data-cursor="Expand"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-acid hover:text-on-acid"
        >
          <Expand className="size-4" strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
}
