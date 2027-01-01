import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import Lenis from "lenis";
import { ScrollContext } from "./scrollContext";

gsap.registerPlugin(ScrollTrigger, Draggable);

export function ScrollProvider({ children, locked = false }) {
  const lenisRef = useRef(null);
  const lockedRef = useRef(locked);

  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    if (lockedRef.current) {
      lenis.stop();
    }

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    let fontsReadyCancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!fontsReadyCancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      fontsReadyCancelled = true;
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock or unlock scrolling cleanly while the Preloader curtain is active
  useEffect(() => {
    if (locked) {
      window.scrollTo(0, 0);
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenisRef.current?.start();
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [locked]);

  const scrollTo = useCallback((target, options = {}) => {
    if (lockedRef.current) return;

    const element =
      typeof target === "string" ? document.querySelector(target) : target;

    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = options.offset ?? -76;

    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(element, {
        offset,
        duration: options.duration ?? 1.05,
        onComplete: () => {
          if (options.focusTarget) {
            element.focus({ preventScroll: true });
          }
        },
      });
    } else {
      element.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
      if (options.focusTarget) {
        element.focus({ preventScroll: true });
      }
    }
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollTo }}>
      {children}
    </ScrollContext.Provider>
  );
}
