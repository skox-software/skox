"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { RunVideoConfig } from "@/content/site";

/**
 * The recorded run, as a hero shows it. The poster is plain HTML, so it paints
 * first (it is the page's largest image). The video mounts only in the
 * browser and only when the visitor hasn't asked for reduced motion; with
 * reduced motion the poster, the finished run, is all there is. It always
 * starts muted; a cut with sound gets a "Sound on" button.
 */
const PHONE = "(max-width: 700px)";
const STILL = "(prefers-reduced-motion: reduce)";

function useMedia(query: string, onServer: boolean) {
  return useSyncExternalStore(
    (change) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", change);
      return () => list.removeEventListener("change", change);
    },
    () => window.matchMedia(query).matches,
    () => onServer,
  );
}

export function RunVideo({ video }: { video: RunVideoConfig }) {
  const still = useMedia(STILL, true);
  const small = useMedia(PHONE, false);
  const cut = small ? video.phone : video.desktop;
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  function toggleSound() {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) void v.play().catch(() => {});
    setMuted(v.muted);
  }

  return (
    <div className="run-media">
      <picture>
        <source media={PHONE} srcSet={video.phone.poster} width={video.phone.width} height={video.phone.height} />
        <img src={video.desktop.poster} width={video.desktop.width} height={video.desktop.height} alt={still ? video.label : ""} fetchPriority="high" decoding="async" />
      </picture>
      {!still && (
        <video ref={ref} key={cut.mp4} autoPlay muted loop playsInline preload="metadata" poster={cut.poster} aria-label={video.label} width={cut.width} height={cut.height} onVolumeChange={(e) => setMuted(e.currentTarget.muted)}>
          <source src={cut.webm} type="video/webm" />
          <source src={cut.mp4} type="video/mp4" />
        </video>
      )}
      {!still && video.audio && (
        <button type="button" className="run-sound" aria-pressed={!muted} onClick={toggleSound}>
          {muted ? "Sound on" : "Sound off"}
        </button>
      )}
    </div>
  );
}
