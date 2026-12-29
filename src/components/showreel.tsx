"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { isLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { showreelDuration, showreelMobileSource, showreelPoster, showreelSource, showreelText } from "@/i18n/showreel";
import styles from "./showreel.module.css";

type CaptionChoice = Locale | "off";

function applyCaptions(video: HTMLVideoElement, choice: CaptionChoice, native = false) {
  for (const track of Array.from(video.textTracks)) {
    track.mode = choice !== "off" && track.language === choice ? (native ? "showing" : "hidden") : "disabled";
  }
}

type IconName = "play" | "pause" | "volume" | "muted" | "expand" | "collapse" | "cc" | "chevron";

function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "play" && <path d="M8 5.5 19 12 8 18.5Z" fill="currentColor" stroke="none" />}
      {name === "pause" && <><path d="M8 5v14M16 5v14" strokeWidth="2.8" /></>}
      {(name === "volume" || name === "muted") && <path d="M3 9h4l5-4v14l-5-4H3Z" />}
      {name === "volume" && <path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />}
      {name === "muted" && <path d="m16 9 5 6m0-6-5 6" />}
      {name === "expand" && <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />}
      {name === "collapse" && <path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5" />}
      {name === "cc" && <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M10 9H7.5a1.5 1.5 0 0 0-1.5 1.5v3A1.5 1.5 0 0 0 7.5 15H10m8-6h-2.5a1.5 1.5 0 0 0-1.5 1.5v3a1.5 1.5 0 0 0 1.5 1.5H18" /></>}
      {name === "chevron" && <path d="m7 10 5 5 5-5" />}
    </svg>
  );
}

function formatTime(seconds: number) {
  const total = Math.floor(Number.isFinite(seconds) ? Math.max(0, seconds) : 0);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

type InlineVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export function Showreel({ locale }: { locale: Locale }) {
  const t = showreelText[locale];
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [state, setState] = useState<"idle" | "playing" | "error">("idle");

  const pathname = usePathname();
  const activeRef = useRef(false);
  const nativeFullscreenRef = useRef(false);
  const [captionText, setCaptionText] = useState("");
  const captionRef = useRef<CaptionChoice>(locale);
  const [captions, setCaptions] = useState<CaptionChoice>(locale);

  // Cache Components preserves hidden pages and their DOM. Stop and release
  // the actual media element before the page becomes hidden or is removed.
  useLayoutEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const player = playerRef.current;

    function stop() {
      if (!video) return;
      const wasActive = activeRef.current || video.hasAttribute("src");
      activeRef.current = false;
      video.pause();
      if (wasActive) {
        video.removeAttribute("src");
        video.load();
        setState("idle");
        setPaused(true);
        setElapsed(0);
        setDuration(0);
        setCaptionText("");
        nativeFullscreenRef.current = false;
        if (document.fullscreenElement === player) void document.exitFullscreen().catch(() => {});
        setFullscreen(false);
      }
    }

    const tracks = Array.from(video.textTracks);

    function syncCaptions() {
      if (!video || !activeRef.current) return;
      if (nativeFullscreenRef.current) {
        const showing = tracks.find(track => track.mode === "showing");
        const choice = showing && isLocale(showing.language) ? showing.language : "off";
        captionRef.current = choice;
        setCaptions(choice);
        setCaptionText("");
        return;
      }
      const track = tracks.find(track => track.language === captionRef.current && track.mode !== "disabled");
      const cues = Array.from(track?.activeCues ?? []);
      setCaptionText(cues.map(cue => (cue as VTTCue).text).join("\n"));
    }

    function enterNativeFullscreen() {
      if (!video) return;
      nativeFullscreenRef.current = true;
      setCaptionText("");
      applyCaptions(video, captionRef.current, true);
    }

    function leaveNativeFullscreen() {
      if (!video) return;
      nativeFullscreenRef.current = false;
      applyCaptions(video, captionRef.current);
      syncCaptions();
    }

    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === player);
    }

    window.addEventListener("pagehide", stop);
    document.addEventListener("fullscreenchange", syncFullscreen);
    video.textTracks.addEventListener("change", syncCaptions);
    for (const track of tracks) track.addEventListener("cuechange", syncCaptions);
    video.addEventListener("webkitbeginfullscreen", enterNativeFullscreen);
    video.addEventListener("webkitendfullscreen", leaveNativeFullscreen);
    return () => {
      window.removeEventListener("pagehide", stop);
      document.removeEventListener("fullscreenchange", syncFullscreen);
      video.textTracks.removeEventListener("change", syncCaptions);
      for (const track of tracks) track.removeEventListener("cuechange", syncCaptions);
      video.removeEventListener("webkitbeginfullscreen", enterNativeFullscreen);
      video.removeEventListener("webkitendfullscreen", leaveNativeFullscreen);
      stop();
    };
  }, [pathname, locale]);

  function chooseCaptions(value: string) {
    if (value !== "off" && !isLocale(value)) return;
    captionRef.current = value;
    setCaptions(value);
    setCaptionText("");
    if (videoRef.current) {
      applyCaptions(videoRef.current, value, nativeFullscreenRef.current);
      const track = Array.from(videoRef.current.textTracks).find(item => item.language === value);
      if (activeRef.current && !nativeFullscreenRef.current) setCaptionText(Array.from(track?.activeCues ?? []).map(cue => (cue as VTTCue).text).join("\n"));
    }
  }

  function start() {
    const video = videoRef.current;
    if (!video) return;
    activeRef.current = true;
    if (state === "error" && video.hasAttribute("src")) video.load();
    else {
      const mobile = window.matchMedia("(max-width: 740px)").matches;
      video.src = mobile ? showreelMobileSource : showreelSource;
    }
    applyCaptions(video, captionRef.current);
    setState("playing");
    // Keep the gesture and the play request together, including on iOS.
    video.play().catch(() => {
      // If playback is blocked, the custom controls remain available. A real
      // media loading/decoding failure is handled by the error event below.
    });
    requestAnimationFrame(() => {
      if (activeRef.current) playerRef.current?.querySelector<HTMLButtonElement>("[data-play-control]")?.focus({ preventScroll: true });
    });
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (state !== "playing") { start(); return; }
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      void video.play().catch(() => {});
    } else video.pause();
  }

  function seek(value: number) {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.max(0, Math.min(value, video.duration));
    setElapsed(video.currentTime);
  }

  function changeVolume(value: number) {
    const video = videoRef.current;
    if (!video) return;
    video.volume = value;
    video.muted = value === 0;
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    if (video.volume === 0) video.volume = 1;
    video.muted = !video.muted;
  }

  async function toggleFullscreen() {
    const player = playerRef.current;
    const video = videoRef.current as InlineVideo | null;
    if (!player || !video) return;
    try {
      if (document.fullscreenElement === player) await document.exitFullscreen();
      else if (player.requestFullscreen) await player.requestFullscreen();
      else video.webkitEnterFullscreen?.();
    } catch {
      // Some mobile browsers support fullscreen only on the video itself.
      try { video.webkitEnterFullscreen?.(); } catch { /* Remain inline. */ }
    }
  }

  const isPlaying = state === "playing" && !paused;
  const progress = duration > 0 ? Math.min(100, elapsed / duration * 100) : 0;

  return (
    <section id="showreel" aria-labelledby="showreel-title" className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="showreel-title" className={styles.title}>{t.title}<span>.</span></h2>
          <p className={styles.meta}>{t.subtitle}<span>{showreelDuration}</span></p>
        </header>
        <div ref={playerRef} className={styles.player} role="group" aria-label={t.videoLabel}>
          <div className={styles.frame}>
          <video
            ref={videoRef}
            className={styles.video}
            controls={false}
            playsInline
            preload="none"
            poster={state === "playing" ? showreelPoster : undefined}
            tabIndex={-1}
            aria-hidden={state !== "playing"}
            aria-label={t.videoLabel}
            onClick={togglePlay}
            onLoadedMetadata={(event) => {
              if (activeRef.current) {
                applyCaptions(event.currentTarget, captionRef.current, nativeFullscreenRef.current);
                setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0);
              }
            }}
            onDurationChange={(event) => {
              if (activeRef.current && Number.isFinite(event.currentTarget.duration)) setDuration(event.currentTarget.duration);
            }}
            onTimeUpdate={(event) => { if (activeRef.current) setElapsed(event.currentTarget.currentTime); }}
            onPlay={() => { if (activeRef.current) setPaused(false); }}
            onPause={() => setPaused(true)}
            onEnded={() => setPaused(true)}
            onVolumeChange={(event) => {
              setMuted(event.currentTarget.muted);
              setVolume(event.currentTarget.volume);
            }}
            onError={() => {
              if (activeRef.current) setState("error");
            }}
          >
            <track kind="captions" srcLang="fr" label="Français" src="/media/captions/showreel-fr.vtt" />
            <track kind="subtitles" srcLang="en" label="English" src="/media/captions/showreel-en.vtt" />
            <track kind="subtitles" srcLang="ar" label="العربية" src="/media/captions/showreel-ar.vtt" />
          </video>
          {state === "playing" && captions !== "off" && captionText && (
            <div className={styles.subtitleOverlay} aria-hidden="true">
              <span lang={captions} dir="auto">{captionText}</span>
            </div>
          )}
          {state !== "playing" && (
            <div className={styles.cover}>
              <Image
                src={showreelPoster}
                alt=""
                width={1280}
                height={720}
                sizes="(max-width: 740px) 94vw, (max-width: 1440px) 88vw, 1260px"
                unoptimized
                loading="lazy"
                className={styles.poster}
              />
              <button type="button" className={styles.play} onClick={start} aria-label={state === "error" ? t.retry : t.play}>
                <span className={styles.playIcon} aria-hidden="true"><span /></span>
                <span>{state === "error" ? t.retry : t.play}</span>
              </button>
              {state === "error" && (
                <div className={styles.error} role="alert">
                  {t.error} <a href={showreelSource} target="_blank" rel="noopener noreferrer">{t.open}</a>
                </div>
              )}
            </div>
          )}
          </div>
          <div className={styles.controls} dir="ltr">
            <input
              className={styles.timeline}
              type="range" min={0} max={duration || 37} step={0.05}
              value={Math.min(elapsed, duration || 37)}
              disabled={state !== "playing" || duration <= 0}
              aria-label={t.seek}
              aria-valuetext={formatTime(elapsed)}
              onChange={(event) => seek(Number(event.target.value))}
              style={{ "--progress": `${progress}%` } as CSSProperties}
            />
            <div className={styles.controlRow}>
              <div className={styles.transport}>
                <button data-play-control type="button" className={styles.transportPlay} onClick={togglePlay} aria-label={isPlaying ? t.pause : t.play} title={isPlaying ? t.pause : t.play}>
                  <Icon name={isPlaying ? "pause" : "play"} />
                </button>
                <span className={styles.time}><span>{formatTime(elapsed)}</span><span className={styles.timeDivider}>/</span><span>{duration > 0 ? formatTime(duration) : showreelDuration}</span></span>
              </div>
              <div className={styles.settings}>
                <div className={styles.sound}>
                  <button type="button" className={styles.control} onClick={toggleMute} aria-label={muted || volume === 0 ? t.unmute : t.mute} title={muted || volume === 0 ? t.unmute : t.mute}>
                    <Icon name={muted || volume === 0 ? "muted" : "volume"} />
                  </button>
                  <input className={styles.volume} type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume} aria-label={t.volume} onChange={(event) => changeVolume(Number(event.target.value))} style={{ "--progress": `${(muted ? 0 : volume) * 100}%` } as CSSProperties} />
                </div>
                <label className={`${styles.captionControl} ${captions !== "off" ? styles.captionActive : ""}`}>
                  <Icon name="cc" />
                  <select aria-label={t.captions} title={t.captions} value={captions} onChange={(event) => chooseCaptions(event.target.value)}>
                    <option value="off">{t.captionsOff}</option>
                    {locales.map(language => (
                      <option key={language} value={language}>{localeMeta[language].name}</option>
                    ))}
                  </select>
                  <Icon name="chevron" />
                </label>
                <button type="button" className={styles.control} onClick={toggleFullscreen} aria-label={fullscreen ? t.exitFullscreen : t.fullscreen} title={fullscreen ? t.exitFullscreen : t.fullscreen}>
                  <Icon name={fullscreen ? "collapse" : "expand"} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
