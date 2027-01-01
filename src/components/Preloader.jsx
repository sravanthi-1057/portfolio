import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { portfolioData } from "../data/portfolioData";
import "./Preloader.css";

const MIN_DISPLAY_MS = 1150;
const MAX_WAIT_MS = 2800;

function collectAssetUrls() {
  const urls = new Set();
  const { preloader, hero, about, projects, journey, achievements } =
    portfolioData;

  if (preloader?.avatarUrl) urls.add(preloader.avatarUrl);
  if (hero?.portraitUrl) urls.add(hero.portraitUrl);
  about?.cards?.forEach((card) => card.imageUrl && urls.add(card.imageUrl));
  projects?.items?.forEach((item) => item.imageUrl && urls.add(item.imageUrl));
  journey?.milestones?.forEach((item) => item.imageUrl && urls.add(item.imageUrl));
  achievements?.certificates?.forEach(
    (cert) => cert.imageUrl && urls.add(cert.imageUrl)
  );

  return Array.from(urls);
}

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve;
    img.src = src;
  });
}

function waitForWindowLoad() {
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    const onLoad = () => {
      window.removeEventListener("load", onLoad);
      resolve();
    };
    window.addEventListener("load", onLoad, { once: true });
  });
}

function AvatarPlaceholder() {
  return (
    <div
      className="preloader-avatar-placeholder"
      role="img"
      aria-label="Profile photo placeholder — add your photo in src/assets/"
    >
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle
          cx="60"
          cy="44"
          r="21"
          fill="#FFE5D9"
          stroke="#FF8066"
          strokeWidth="3"
        />
        <path
          d="M25 104C28 81 42 70 60 70C78 70 92 81 95 104"
          fill="#FFE5D9"
          stroke="#FF8066"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="preloader-placeholder-label">your photo</span>
    </div>
  );
}

function Preloader({ onRevealStart, onFinish }) {
  const rootRef = useRef(null);
  const barFillRef = useRef(null);
  const progressBarElRef = useRef(null);
  const progressTweenRef = useRef(null);
  const progressRef = useRef(0);

  const revealStartRef = useRef(onRevealStart);
  const finishRef = useRef(onFinish);

  useEffect(() => {
    revealStartRef.current = onRevealStart;
    finishRef.current = onFinish;
  }, [onRevealStart, onFinish]);

  const [isReady, setIsReady] = useState(false);

  const { preloader, hero } = portfolioData;
  const avatarSrc = preloader?.avatarUrl || hero?.portraitUrl || null;
  const avatarAlt = preloader?.avatarAlt || hero?.portraitAlt || "Sravanthi";
  const greetingText = preloader?.greeting || "hi, it's Sravanthi!";

  // Track real page readiness: fonts, document load, and configured assets
  useEffect(() => {
    let cancelled = false;
    const startTime = performance.now();
    const assetUrls = collectAssetUrls();

    const fontsReady = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();
    const windowReady = waitForWindowLoad();
    const imagesReady = Promise.all(assetUrls.map(preloadImage));

    const safetyTimeout = new Promise((resolve) => {
      setTimeout(resolve, MAX_WAIT_MS);
    });

    const minDisplayDelay = (elapsed) =>
      new Promise((resolve) => {
        const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
        setTimeout(resolve, remaining);
      });

    Promise.race([
      Promise.all([fontsReady, windowReady, imagesReady]),
      safetyTimeout,
    ]).then(async () => {
      if (cancelled) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!reduced) {
        await minDisplayDelay(performance.now() - startTime);
      }

      if (!cancelled) {
        setIsReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Entrance sequence: speech bubble -> circular portrait -> progress bar fill
  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return undefined;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      if (barFillRef.current) {
        barFillRef.current.style.transform = "scaleX(1)";
      }
      if (progressBarElRef.current) {
        progressBarElRef.current.value = 100;
      }
      progressRef.current = 100;
      return undefined;
    }

    const progressState = { value: 0 };
    if (progressBarElRef.current) {
      progressBarElRef.current.value = 0;
    }

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      introTl
        .from(".preloader-bubble", {
          y: 14,
          scale: 0.9,
          opacity: 0,
          duration: 0.52,
          ease: "back.out(1.7)",
        })
        .from(
          ".preloader-avatar-frame",
          {
            scale: 0.72,
            opacity: 0,
            duration: 0.58,
            ease: "back.out(1.5)",
          },
          "-=0.34"
        )
        .from(
          ".preloader-bar-track",
          {
            y: 8,
            opacity: 0,
            duration: 0.34,
          },
          "-=0.28"
        );

      progressTweenRef.current = gsap.to(progressState, {
        value: 86,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          const val = Math.round(progressState.value);
          progressRef.current = val;
          if (barFillRef.current) {
            barFillRef.current.style.transform = `scaleX(${val / 100})`;
          }
          if (progressBarElRef.current) {
            progressBarElRef.current.value = val;
          }
        },
      });
    }, rootEl);

    return () => {
      progressTweenRef.current?.kill();
      ctx.revert();
    };
  }, []);

  // Finish progress to 100% and glide the peach curtain away smoothly
  useEffect(() => {
    if (!isReady || !rootRef.current) return undefined;

    const rootEl = rootRef.current;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      const timer = setTimeout(() => {
        revealStartRef.current?.();
        gsap.to(rootEl, {
          opacity: 0,
          duration: 0.25,
          ease: "power1.out",
          onComplete: () => finishRef.current?.(),
        });
      }, 150);

      return () => clearTimeout(timer);
    }

    progressTweenRef.current?.kill();

    const fillProxy = { value: Math.max(progressRef.current, 78) };

    const exitTl = gsap.timeline({
      onComplete: () => {
        finishRef.current?.();
      },
    });

    exitTl
      .to(fillProxy, {
        value: 100,
        duration: 0.28,
        ease: "power2.out",
        onUpdate: () => {
          const val = Math.min(100, Math.round(fillProxy.value));
          progressRef.current = val;
          if (barFillRef.current) {
            barFillRef.current.style.transform = `scaleX(${val / 100})`;
          }
          if (progressBarElRef.current) {
            progressBarElRef.current.value = val;
          }
        },
      })
      .to({}, { duration: 0.08 })
      .to(
        ".preloader-bubble, .preloader-avatar-frame, .preloader-bar-track",
        {
          scale: 0.82,
          opacity: 0,
          duration: 0.32,
          stagger: 0.04,
          ease: "back.in(1.6)",
        }
      )
      .add(() => {
        revealStartRef.current?.();
      }, "-=0.08")
      .to(
        rootEl,
        {
          yPercent: -100,
          duration: 0.8,
          ease: "expo.inOut",
        },
        "-=0.05"
      );

    return () => {
      exitTl.kill();
    };
  }, [isReady]);

  return (
    <div
      ref={rootRef}
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading Sravanthi portfolio"
    >
      <div className="preloader-stack">
        {/* White speech bubble above circular portrait */}
        <div className="preloader-bubble">
          <span className="preloader-bubble-text">{greetingText}</span>
        </div>

        {/* Circular profile photo with white border */}
        <div className="preloader-avatar-frame">
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={avatarAlt}
              width="160"
              height="160"
              className="preloader-avatar-img"
            />
          ) : (
            <AvatarPlaceholder />
          )}
        </div>

        {/* Slim white bar with coral fill */}
        <div className="preloader-bar-track" aria-hidden="true">
          <div className="preloader-bar-fill" ref={barFillRef} />
        </div>

        <progress
          ref={progressBarElRef}
          className="visually-hidden"
          max={100}
          aria-label="Portfolio loading progress"
        />
      </div>
    </div>
  );
}

export default Preloader;
