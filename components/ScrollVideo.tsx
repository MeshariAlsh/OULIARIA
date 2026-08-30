"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ScrollVideoProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  body?: string;
  videoSrc: string;
  posterSrc: string;
  duration?: number;
  align?: "left" | "right";
  objectPosition?: string;
  hero?: boolean;
  scrollCue?: string;
  locale?: "en" | "ar";
};

export default function ScrollVideo({
  id,
  index,
  eyebrow,
  title,
  body,
  videoSrc,
  posterSrc,
  duration = 8.04,
  align = "left",
  objectPosition = "center center",
  hero = false,
  scrollCue = "Scroll to discover",
  locale = "en",
}: ScrollVideoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const copy = copyRef.current;
    const curtain = curtainRef.current;
    const indicator = indicatorRef.current;

    if (!section || !video || !copy || !curtain || !indicator) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let targetTime = 0;
    let renderedTime = 0;
    let mediaDuration = duration;
    let lastInputAt = performance.now();
    let lastFrame = -1;
    let initialized = false;
    let lastRafAt = 0;

    const SOURCE_FPS = 24;
    const FRAME_DURATION = 1 / SOURCE_FPS;
    const ACTIVE_RESPONSE = 0.045;
    const SETTLE_RESPONSE = 0.14;
    const INPUT_GRACE_MS = 72;

    const commitFrame = (time: number, force = false) => {
      if (!Number.isFinite(video.duration) || video.readyState < 1) return;

      const safeDuration = Math.max(0, mediaDuration - 0.04);
      const frame = Math.max(
        0,
        Math.min(Math.round(time * SOURCE_FPS), Math.floor(safeDuration * SOURCE_FPS)),
      );

      // The masters are 24 fps, so seeking more often than a source frame only
      // makes the decoder work harder and can produce tiny end-of-gesture jumps.
      if (!force && frame === lastFrame) return;

      lastFrame = frame;
      const frameTime = Math.min(safeDuration, frame * FRAME_DURATION);

      if (Math.abs(video.currentTime - frameTime) > FRAME_DURATION * 0.2) {
        video.currentTime = frameTime;
      }
    };

    const renderSeek = (now: number) => {
      rafId = 0;

      if (!Number.isFinite(video.duration) || video.readyState < 1) return;

      const previousNow = lastRafAt || now;
      const dt = Math.min(0.05, Math.max(0.001, (now - previousNow) / 1000));
      lastRafAt = now;

      const inputIsActive = now - lastInputAt < INPUT_GRACE_MS;
      const distance = targetTime - renderedTime;

      // Follow closely while the user is moving, then switch to a softer damping
      // curve when input stops. This leaves a short, physical-looking tail instead
      // of ending on a hard decoder seek.
      const response = inputIsActive ? ACTIVE_RESPONSE : SETTLE_RESPONSE;
      const alpha = 1 - Math.exp(-dt / response);
      renderedTime += distance * alpha;

      // Once the remaining motion is below roughly a third of a source frame, snap
      // into a dead zone. That prevents tiny trackpad events/decoder corrections
      // from making the final frame vibrate.
      const remaining = Math.abs(targetTime - renderedTime);
      const settled = !inputIsActive && remaining < FRAME_DURATION * 0.34;

      if (settled) {
        renderedTime = targetTime;
        commitFrame(renderedTime, true);
        lastRafAt = 0;
        return;
      }

      commitFrame(renderedTime);
      rafId = requestAnimationFrame(renderSeek);
    };

    const startSeekLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(renderSeek);
    };

    const seekToProgress = (progress: number) => {
      const safeDuration = Math.max(0, mediaDuration - 0.04);
      const nextTarget = Math.min(safeDuration, Math.max(0, progress * safeDuration));

      lastInputAt = performance.now();
      targetTime = nextTarget;

      // On the first ScrollTrigger update (including a restored page position),
      // sync immediately. Subsequent updates get the short inertial response.
      if (!initialized) {
        initialized = true;
        renderedTime = targetTime;
        commitFrame(renderedTime, true);
        return;
      }

      startSeekLoop();
    };

    const primeVideo = () => {
      mediaDuration = Number.isFinite(video.duration) ? video.duration : duration;
      video.pause();

      // Prime the decoder without visibly advancing the scene.
      if (video.currentTime === 0) {
        try {
          video.currentTime = 0.001;
        } catch {
          // Some browsers reject an early seek before enough metadata is available.
        }
      }

      ScrollTrigger.refresh();
    };

    video.pause();
    video.load();

    if (reducedMotion) {
      const setReducedFrame = () => {
        mediaDuration = Number.isFinite(video.duration) ? video.duration : duration;
        video.currentTime = Math.min(mediaDuration * 0.55, mediaDuration - 0.04);
      };

      if (video.readyState >= 1) setReducedFrame();
      else video.addEventListener("loadedmetadata", setReducedFrame, { once: true });

      curtain.style.opacity = "0";
      copy.style.opacity = "1";
      indicator.style.transform = "scaleY(0.55)";

      return () => {
        video.removeEventListener("loadedmetadata", setReducedFrame);
      };
    }

    const ctx = gsap.context(() => {
      gsap.set(curtain, { opacity: hero ? 0 : 1 });
      gsap.set(copy, { opacity: hero ? 1 : 0, y: hero ? 0 : 26 });
      gsap.set(indicator, { scaleY: 0, transformOrigin: "top" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          // `true` keeps scroll and footage locked together. The old 0.35 value
          // intentionally lagged behind the user's gesture and made the video feel heavy.
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => seekToProgress(self.progress),
        },
      });

      tl.to(indicator, { scaleY: 1, duration: 1 }, 0).to(
        curtain,
        { opacity: 0, duration: hero ? 0.01 : 0.1 },
        0,
      );

      if (!hero) {
        tl.to(
          copy,
          { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" },
          0.07,
        ).to(copy, { opacity: 1, duration: 0.32 }, 0.19);
      }

      tl.to(
        copy,
        { opacity: 0, y: -18, duration: 0.13, ease: "power2.in" },
        0.56,
      ).to(curtain, { opacity: 1, duration: 0.13 }, 0.87);
    }, section);

    if (video.readyState >= 1) primeVideo();
    video.addEventListener("loadedmetadata", primeVideo);
    video.addEventListener("canplay", primeVideo, { once: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", primeVideo);
      video.removeEventListener("canplay", primeVideo);
      ctx.revert();
    };
  }, [duration, hero]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`scroll-scene ${hero ? "scroll-scene--hero" : ""} ${locale === "ar" ? "scroll-scene--ar" : ""}`}
    >
      <div className="scroll-scene__sticky">
        <video
          ref={videoRef}
          className="scroll-scene__video"
          src={videoSrc}
          poster={posterSrc}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          aria-hidden="true"
          style={{ objectPosition }}
        />

        <div className="scroll-scene__veil" aria-hidden="true" />
        <div ref={curtainRef} className="scroll-scene__curtain" aria-hidden="true" />
        <div className="film-grain" aria-hidden="true" />

        <div className={`scene-copy scene-copy--${align}`} ref={copyRef}>
          <div className="scene-copy__meta">
            <span>{index}</span>
            <span>{eyebrow}</span>
          </div>
          <h2>{title}</h2>
          {body ? <p>{body}</p> : null}
        </div>

        {hero ? (
          <div className="hero-scroll-cue" aria-hidden="true">
            <span>{scrollCue}</span>
            <i />
          </div>
        ) : null}

        <div className="scene-progress" aria-hidden="true">
          <span>{index}</span>
          <div className="scene-progress__track">
            <div ref={indicatorRef} className="scene-progress__fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
