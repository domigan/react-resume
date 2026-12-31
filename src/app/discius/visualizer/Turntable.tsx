"use client";

/* eslint-disable @next/next/no-img-element -- Audius artwork is served from dynamic content hosts. */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowBack, ArrowOutward, GraphicEq, MusicNote, Pause, PlayArrow,
  Search, SkipNext, SkipPrevious, VolumeUp,
} from "@mui/icons-material";
import { fetchTracks, streamUrl, type Track } from "../audius-api/api_v1";
import { genres } from "../actions/utils";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
}

function ArtworkImage({ sources, lazy }: { sources: string[]; lazy: boolean }) {
  const [attempt, setAttempt] = useState(0);
  if (attempt >= sources.length) return null;
  return <img src={sources[attempt]} alt="" loading={lazy ? "lazy" : "eager"} decoding="async" onError={() => setAttempt(attempt + 1)} />;
}

function artworkSources(src: string, mirrors: string[] = []) {
  try {
    const { pathname } = new URL(src);
    return [...new Set([src, ...mirrors.map((mirror) => new URL(pathname, mirror).href)])];
  } catch {
    return [src];
  }
}

function Artwork({ track, size = "small" }: { track: Track | null; size?: "small" | "large" }) {
  const src = size === "large" ? track?.artwork?.["480x480"] : track?.artwork?.["150x150"];
  return (
    <span className={`discius-artwork discius-artwork--${size}`}>
      <MusicNote aria-hidden="true" />
      {src && <ArtworkImage key={src} sources={artworkSources(src, track?.artwork?.mirrors)} lazy={size === "small"} />}
    </span>
  );
}

export default function Turntable() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const requestId = useRef(0);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [queue, setQueue] = useState<Track[]>([]);
  const [queueIndex, setQueueIndex] = useState(-1);
  const [genre, setGenre] = useState("Trending");
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [playError, setPlayError] = useState("");
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [reload, setReload] = useState(0);
  const [view, setView] = useState<"browse" | "queue">("browse");
  const current = queue[queueIndex] ?? null;
  const controlsRef = useRef<HTMLDivElement>(null);
  const [controlsVisible, setControlsVisible] = useState(true);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const observer = new IntersectionObserver(([entry]) => setControlsVisible(entry.isIntersecting));
    observer.observe(controls);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError("");
    fetchTracks({ query: searchTerm, genre }, controller.signal)
      .then(setTracks)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Could not load Audius tracks:", error);
        setTracks([]);
        setLoadError("Couldn’t load tracks from Audius. Check your connection and try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [genre, searchTerm, reload]);

  useEffect(() => {
    const audio = audioRef.current;
    const playbackRequest = requestId;
    return () => {
      playbackRequest.current++;
      audio?.pause();
    };
  }, []);

  const startTrack = useCallback((nextQueue: Track[], index: number) => {
    const audio = audioRef.current;
    const track = nextQueue[index];
    if (!audio || !track) return;
    const id = ++requestId.current;
    audio.pause();
    audio.src = streamUrl(track.id);
    audio.volume = volume;
    setQueue(nextQueue);
    setQueueIndex(index);
    setCurrentTime(0);
    setDuration(track.duration);
    setPlaying(false);
    setPlayError("");
    audio.play().catch((error: unknown) => {
      if (id !== requestId.current) return;
      console.error("Could not play Audius track:", error);
      setPlaying(false);
      setPlayError("This track couldn’t be played. Try again or choose another track.");
    });
  }, [volume]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!current) {
      if (tracks.length) startTrack(tracks, 0);
      return;
    }
    if (!audio.paused) {
      requestId.current++;
      audio.pause();
      return;
    }
    setPlayError("");
    const id = ++requestId.current;
    audio.play().catch((error: unknown) => {
      if (id !== requestId.current) return;
      console.error("Could not resume Audius track:", error);
      setPlayError("Playback couldn’t be started. Try again or choose another track.");
    });
  };

  const next = () => {
    if (queueIndex + 1 < queue.length) startTrack(queue, queueIndex + 1);
  };
  const previous = () => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
    } else if (queueIndex > 0) {
      startTrack(queue, queueIndex - 1);
    }
  };
  const selectGenre = (nextGenre: string) => {
    setView("browse");
    setGenre(nextGenre);
    setQuery("");
    setSearchTerm("");
  };
  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = query.trim();
    setView("browse");
    setSearchTerm(term);
    if (!term) setGenre("Trending");
  };
  const heading = searchTerm ? `Results for “${searchTerm}”` : genre === "Trending" ? "Trending tracks" : `${genre} tracks`;
  const remaining = Math.max(queue.length - queueIndex - 1, 0);
  const visibleTracks = view === "queue" ? queue.slice(queueIndex + 1) : tracks;

  const status = view === "queue" || loadError ? "" : loading ? "Loading tracks" : `${tracks.length} tracks loaded`;

  return (
    <div className={`discius ${current ? "has-track" : ""}`}>
      <a className="discius-skip" href="#discius-discover">Skip to tracklist</a>
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onDurationChange={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) setDuration(event.currentTarget.duration);
        }}
        onEnded={() => {
          setPlaying(false);
          if (queueIndex + 1 < queue.length) next();
        }}
        onError={() => {
          if (audioRef.current?.src) {
            setPlaying(false);
            setPlayError("This Audius stream is unavailable. Try another track.");
          }
        }}
      />
      <header className="discius-header">
        <Link className="discius-back" href="/" aria-label="Back to portfolio"><ArrowBack fontSize="small" /> <span>Portfolio</span></Link>
        <Link className="discius-logo" href="/discius"><span className="discius-logo-mark"><GraphicEq /></span> discius<span className="discius-logo-dot">.</span></Link>
        <a className="discius-powered" href="https://audius.co" target="_blank" rel="noopener noreferrer">POWERED BY <strong>AUDIUS ↗</strong></a>
      </header>

      <main className="discius-main">
        <div className="discius-intro">
          <div><p className="discius-kicker"><span /> MUSIC FROM THE AUDIUS NETWORK</p><h1>Explore Audius. <em>Press play.</em></h1></div>
          <p>Search tracks and artists, or browse what&apos;s trending by genre.</p>
        </div>
        <div className="discius-layout">
          <section className="discius-player" aria-label="Music player">
            <div className="discius-panel-top"><span><span className="discius-live-dot" /> {playing ? "NOW PLAYING" : "THE LISTENING ROOM"}</span><GraphicEq fontSize="small" /></div>
            <div className={`discius-record ${playing ? "is-playing" : ""}`}>
              <div className="discius-record-inner"><Artwork track={current} size="large" /><span className="discius-spindle" /></div>
            </div>
            <div className="discius-now">
              <span className="discius-now-label">{current ? (playing ? "NOW PLAYING" : "SELECTED TRACK") : "READY WHEN YOU ARE"}</span>
              <h2>{current?.title ?? "Pick a track to play"}</h2>
              <p>{current?.user.name ?? "Choose a track from the list"}</p>
              {current?.permalink && <a href={`https://audius.co${current.permalink}`} target="_blank" rel="noopener noreferrer">View on Audius <ArrowOutward /></a>}
            </div>
            <div className="discius-progress">
              <label className="discius-sr-only" htmlFor="discius-seek">Track position</label>
              <input id="discius-seek" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(currentTime, duration || 0)} disabled={!current || !duration} aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`} onChange={(event) => {
                if (audioRef.current) {
                  audioRef.current.currentTime = Number(event.target.value);
                  setCurrentTime(Number(event.target.value));
                }
              }} />
              <div><span>{formatTime(currentTime)}</span><span>{formatTime(duration)}</span></div>
            </div>
            <div className="discius-controls" ref={controlsRef}>
              <button type="button" onClick={previous} disabled={!current || (queueIndex === 0 && currentTime <= 3)} aria-label="Previous track or restart"><SkipPrevious /></button>
              <button type="button" className="discius-play" onClick={togglePlayback} disabled={!current && (loading || !!loadError || !tracks.length)} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause /> : <PlayArrow />}</button>
              <button type="button" onClick={next} disabled={!current || queueIndex >= queue.length - 1} aria-label="Next track"><SkipNext /></button>
            </div>
            <div className="discius-volume"><VolumeUp fontSize="small" /><label className="discius-sr-only" htmlFor="discius-volume">Volume</label><input id="discius-volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => {
              const nextVolume = Number(event.target.value);
              setVolume(nextVolume);
              if (audioRef.current) audioRef.current.volume = nextVolume;
            }} /><span>{Math.round(volume * 100)}%</span></div>
            {playError && <p className="discius-error" role="alert">{playError}</p>}
            <p className="discius-player-footer">{current ? `${remaining} ${remaining === 1 ? "TRACK" : "TRACKS"} UP NEXT` : "STREAMING VIA AUDIUS"} <span>✳</span></p>
          </section>

          <section className="discius-discover" id="discius-discover" tabIndex={-1} aria-label="Discover music">
            <p className="discius-sr-only" role="status">{status}</p>
            <div className="discius-discover-heading"><div><p className="discius-kicker">EXPLORE THE NETWORK</p><h2>Discover music<span>.</span></h2></div><span className="discius-discover-icon"><GraphicEq /></span></div>
            <form className="discius-search" onSubmit={submitSearch}>
              <Search aria-hidden="true" />
              <label htmlFor="discius-search" className="discius-sr-only">Search tracks and artists</label>
              <input id="discius-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tracks or artists..." />
              <button type="submit">Search <span>↗</span></button>
            </form>
            <div className="discius-filters"><span>BROWSE BY GENRE</span><label htmlFor="discius-genre" className="discius-sr-only">Browse by genre</label><select id="discius-genre" value={searchTerm ? "" : genre} onChange={(event) => selectGenre(event.target.value)}>
              {searchTerm && <option value="" disabled>Search results</option>}
              {genres.map((item: string) => <option value={item} key={item}>{item}</option>)}
            </select></div>
            <div className="discius-tabs" aria-label="Tracklist view">
              <button type="button" className={view === "browse" ? "is-active" : ""} aria-pressed={view === "browse"} onClick={() => setView("browse")}>Browse</button>
              <button type="button" className={view === "queue" ? "is-active" : ""} aria-pressed={view === "queue"} onClick={() => setView("queue")}>Up next <span>{remaining}</span></button>
            </div>
            <div className="discius-list-heading"><div><span>THE TRACKLIST</span><h3>{view === "queue" ? "Up next" : heading}</h3></div><span>{view === "queue" || (!loading && !loadError) ? `${visibleTracks.length} TRACKS` : ""}</span></div>
            <div className="discius-track-list">
              {view === "browse" && loading ? <div className="discius-empty"><span className="discius-spinner" /> Tuning in to Audius...</div> : view === "browse" && loadError ? <div className="discius-empty"><p role="alert">{loadError}</p><button type="button" onClick={() => setReload((value) => value + 1)}>Try again ↗</button></div> : visibleTracks.length === 0 ? <div className="discius-empty">{view === "queue" ? "No tracks up next. Choose a track from Browse to start a queue." : "No playable tracks found. Try another search or genre."}</div> : visibleTracks.map((track, index) => (
                <button className={`discius-track ${current?.id === track.id ? "is-current" : ""}`} type="button" key={`${track.id}-${index}`} onClick={() => view === "queue" ? startTrack(queue, queueIndex + index + 1) : startTrack(tracks, index)} aria-current={current?.id === track.id ? "true" : undefined}>
                  <span className="discius-sr-only">Play </span>
                  <span className="discius-track-number" aria-hidden="true">{current?.id === track.id && playing ? <GraphicEq /> : String(index + 1).padStart(2, "0")}</span>
                  <Artwork track={track} />
                  <span className="discius-track-info"><strong>{track.title}</strong><span>{track.user.name}</span></span>
                  <span className="discius-track-genre">{track.genre || "Music"}</span>
                  <span className="discius-track-duration">{formatTime(track.duration)}</span>
                  <span className="discius-track-play"><PlayArrow /></span>
                </button>
              ))}
            </div>
            <div className="discius-discover-footer"><span>TRACKS FROM THE AUDIUS NETWORK</span><span>✳</span></div>
          </section>
        </div>
      </main>
      <footer className="discius-footer"><span>DISCIUS / MUSIC DISCOVERY</span><span>BUILT WITH THE <a href="https://audius.co" target="_blank" rel="noopener noreferrer">AUDIUS API ↗</a></span></footer>
      {current && !controlsVisible && (
        <section className="discius-mini" aria-label="Mini player">
          <Artwork track={current} />
          <div className="discius-mini-info"><strong>{current.title}</strong><span>{playError ? "Couldn’t play this track" : current.user.name}</span></div>
          <button type="button" onClick={previous} disabled={queueIndex === 0 && currentTime <= 3} aria-label="Previous track or restart"><SkipPrevious /></button>
          <button type="button" className="discius-play" onClick={togglePlayback} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause /> : <PlayArrow />}</button>
          <button type="button" onClick={next} disabled={queueIndex >= queue.length - 1} aria-label="Next track"><SkipNext /></button>
        </section>
      )}
    </div>
  );
}
