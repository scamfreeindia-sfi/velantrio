"use client";

import { useEffect, useRef, useState } from "react";

// Managed in the ScamFree India admin panel: UI Data > Velantrio Video.
// The live origin must also be in connect-src, media-src and img-src in public/.htaccess.
const VIDEO_API_URL =
  process.env.NEXT_PUBLIC_VIDEO_API_URL ??
  (process.env.NODE_ENV === "development"
    ? // Run the panel with: php artisan serve --port=8001
      "http://127.0.0.1:8001/api/velantrio/video"
    : "https://scamfreeind.in/api/velantrio/video");
const REQUEST_TIMEOUT_MS = 8000;

type Video = { src: string; poster?: string };

/** Accepts only files hosted by the admin panel itself. */
function fromPanel(url: unknown): string | undefined {
  if (typeof url !== "string") return undefined;
  try {
    return new URL(url).origin === new URL(VIDEO_API_URL).origin ? url : undefined;
  } catch {
    return undefined;
  }
}

async function loadVideo(): Promise<Video | null> {
  try {
    const response = await fetch(VIDEO_API_URL, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    if (!response.ok) return null;
    const { data } = await response.json();
    const src = fromPanel(data?.video_url);
    return src ? { src, poster: fromPanel(data.poster_url) } : null;
  } catch {
    return null;
  }
}

/**
 * Contact page opener. On large screens the portal's video plays behind the text. On phones and tablets
 * it plays whole, with the text over its faded lower edge, because cropping a wide video cuts off any words inside it.
 * Without a video, the dark background stays.
 */
export function ContactHero({ title, subtitle }: { title: string; subtitle: string }) {
  const [video, setVideo] = useState<Video | null | "loading">("loading");

  useEffect(() => {
    let active = true;
    loadVideo().then((result) => {
      if (active) setVideo(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-graphite text-white facet-dark lg:flex-row lg:items-center lg:min-h-[min(100svh,46rem)]">
      {video && (
        // Holds the video's place while it loads, so the text below does not jump.
        <div aria-hidden className="pointer-events-none relative mt-24 aspect-video w-full max-lg:[mask-image:linear-gradient(to_bottom,black_45%,transparent)] lg:absolute lg:inset-0 lg:-z-10 lg:mt-0 lg:aspect-auto">
          {video !== "loading" && <BackgroundVideo {...video} onError={() => setVideo(null)} />}
        </div>
      )}
      <div
        className={`relative mx-auto w-full max-w-7xl px-5 pb-14 sm:px-6 lg:pt-40 lg:pb-24 ${video ? "-mt-14 sm:-mt-24 lg:mt-0" : "pt-36"}`}
      >
        <div className="max-w-2xl [text-shadow:0_1px_16px_rgba(0,0,0,0.55)]">
          <span aria-hidden className="mb-7 block h-1.5 w-20 -skew-x-[30deg] bg-action" />
          <h1 className="font-display-wide text-[clamp(2.125rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white text-pretty">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}

/** Decoration only: silent, looping and without controls. It fades in once it can play. */
function BackgroundVideo({ src, poster, onError }: Video & { onError: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // People who turned animations off in their system settings get a still frame.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const play = () => {
      if (reduced.matches) video.pause();
      else if (!document.hidden) video.play().catch(() => {});
    };
    video.muted = true;
    play();
    // Browsers may stop background videos, for example when the tab was hidden.
    video.addEventListener("pause", play);
    document.addEventListener("visibilitychange", play);
    reduced.addEventListener("change", play);
    return () => {
      video.removeEventListener("pause", play);
      document.removeEventListener("visibilitychange", play);
      reduced.removeEventListener("change", play);
    };
  }, []);

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-1000 ease-out ${ready || poster ? "opacity-100" : "opacity-0"}`}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        className="h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
        onLoadedData={() => setReady(true)}
        onError={onError}
      />
      {/* Large screens: keeps the text and the menu readable over any video. The edge follows the logo's angle. */}
      <div className="absolute inset-0 hidden lg:block lg:bg-[linear-gradient(120deg,rgba(20,23,28,0.62)_20%,rgba(20,23,28,0.3)_52%,transparent_78%)]" />
      <div className="absolute inset-x-0 top-0 hidden h-28 lg:block bg-linear-to-b from-graphite/55 to-transparent" />
    </div>
  );
}
