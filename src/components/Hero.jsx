import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import { useScroll } from "../context/scrollContext";
import "./Hero.css";

function Hero({ ready = true }) {
  const { scrollTo } = useScroll();
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const stickerRefs = useRef([]);

  const { hero } = portfolioData;

  // Coordinated Hero entrance choreography (waits for Preloader curtain when active)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!ready) {
          gsap.set(
            [
              ".hero-eyebrow",
              ".hero-greeting",
              ".hero-headline",
              ".hero-portrait-stage",
              ".hero-sticker",
              ".hero-subtitle",
              ".hero-actions",
              ".hero-scroll-btn",
            ],
            { autoAlpha: 0 }
          );
          return;
        }

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-eyebrow", {
          y: 18,
          opacity: 0,
          scale: 0.92,
          duration: 0.52,
        })
          .from(
            ".hero-greeting",
            {
              y: 22,
              opacity: 0,
              duration: 0.48,
            },
            "-=0.3"
          )
          .from(
            ".hero-headline",
            {
              y: 34,
              opacity: 0,
              duration: 0.68,
            },
            "-=0.32"
          )
          .from(
            ".hero-highlight-stroke",
            {
              strokeDashoffset: 320,
              duration: 0.72,
              ease: "power2.inOut",
            },
            "-=0.35"
          )
          .from(
            ".hero-portrait-stage",
            {
              y: 34,
              scale: 0.9,
              opacity: 0,
              duration: 0.72,
              ease: "back.out(1.4)",
            },
            "-=0.52"
          )
          .from(
            ".hero-sticker",
            {
              scale: 0.5,
              opacity: 0,
              duration: 0.48,
              stagger: 0.08,
              ease: "back.out(1.8)",
            },
            "-=0.45"
          )
          .from(
            ".hero-subtitle, .hero-actions, .hero-scroll-btn",
            {
              y: 18,
              opacity: 0,
              duration: 0.48,
              stagger: 0.08,
            },
            "-=0.3"
          );
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [ready], revertOnUpdate: true }
  );

  // Ambient float & cursor-following effects
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Subtle ambient float on decorative stickers
        stickerRefs.current.forEach((el, index) => {
          if (!el) return;
          gsap.to(el, {
            y: index % 2 === 0 ? -7 : 7,
            rotation: index % 2 === 0 ? "+=2" : "-=2",
            duration: 2.6 + index * 0.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        // Subtle scroll indicator bounce
        gsap.to(".hero-scroll-arrow", {
          y: 6,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Cursor-following tilt + placeholder eye tracking (desktop fine pointers only)
        const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
        const heroEl = heroRef.current;
        const portraitEl = portraitWrapRef.current;

        if (!hasFinePointer || !heroEl || !portraitEl) return undefined;

        const rotX = gsap.quickTo(portraitEl, "rotationX", {
          duration: 0.45,
          ease: "power3.out",
        });
        const rotY = gsap.quickTo(portraitEl, "rotationY", {
          duration: 0.45,
          ease: "power3.out",
        });
        const moveX = gsap.quickTo(portraitEl, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        const moveY = gsap.quickTo(portraitEl, "y", {
          duration: 0.45,
          ease: "power3.out",
        });

        const pupilLeftX = leftPupilRef.current
          ? gsap.quickTo(leftPupilRef.current, "x", {
              duration: 0.25,
              ease: "power2.out",
            })
          : null;
        const pupilLeftY = leftPupilRef.current
          ? gsap.quickTo(leftPupilRef.current, "y", {
              duration: 0.25,
              ease: "power2.out",
            })
          : null;
        const pupilRightX = rightPupilRef.current
          ? gsap.quickTo(rightPupilRef.current, "x", {
              duration: 0.25,
              ease: "power2.out",
            })
          : null;
        const pupilRightY = rightPupilRef.current
          ? gsap.quickTo(rightPupilRef.current, "y", {
              duration: 0.25,
              ease: "power2.out",
            })
          : null;

        const stickerQuick = stickerRefs.current.map((el, idx) => {
          if (!el) return null;
          const depth = (idx % 3) * 5 + 8;
          return {
            depth,
            x: gsap.quickTo(el, "x", { duration: 0.55, ease: "power2.out" }),
            y: gsap.quickTo(el, "y", { duration: 0.55, ease: "power2.out" }),
          };
        });

        const handlePointerMove = (event) => {
          const rect = heroEl.getBoundingClientRect();
          const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

          // Keep head/card tilt super subtle so facial identity is never distorted
          rotY(gsap.utils.clamp(-4, 4, normX * 4));
          rotX(gsap.utils.clamp(-4, 4, -normY * 4));
          moveX(gsap.utils.clamp(-8, 8, normX * 7));
          moveY(gsap.utils.clamp(-8, 8, normY * 7));

          if (pupilLeftX && pupilLeftY && pupilRightX && pupilRightY) {
            const px = gsap.utils.clamp(-4.2, 4.2, normX * 4.2);
            const py = gsap.utils.clamp(-3.2, 3.2, normY * 3.2);
            pupilLeftX(px);
            pupilLeftY(py);
            pupilRightX(px);
            pupilRightY(py);
          }

          stickerQuick.forEach((item, idx) => {
            if (!item) return;
            const dir = idx % 2 === 0 ? 1 : -1;
            item.x(normX * item.depth * dir);
            item.y(normY * item.depth * 0.65 * dir);
          });
        };

        const handlePointerLeave = () => {
          rotX(0);
          rotY(0);
          moveX(0);
          moveY(0);
          pupilLeftX?.(0);
          pupilLeftY?.(0);
          pupilRightX?.(0);
          pupilRightY?.(0);
          stickerQuick.forEach((item) => {
            if (!item) return;
            item.x(0);
            item.y(0);
          });
        };

        heroEl.addEventListener("pointermove", handlePointerMove);
        heroEl.addEventListener("pointerleave", handlePointerLeave);

        return () => {
          heroEl.removeEventListener("pointermove", handlePointerMove);
          heroEl.removeEventListener("pointerleave", handlePointerLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const setStickerRef = (index) => (el) => {
    stickerRefs.current[index] = el;
  };

  return (
    <section id="home" className="hero-section" ref={heroRef} tabIndex={-1}>
      <div className="hero-container">
        {/* Top intro & headline */}
        <div className="hero-text-col">
          <div className="hero-eyebrow">
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                fill="#FF8066"
                stroke="#30221F"
                strokeWidth="2"
              />
            </svg>
            <span>{hero.eyebrow}</span>
          </div>

          <p className="hero-greeting hand-note">{hero.greeting}</p>

          <h1 className="hero-headline">
            {hero.headlineBefore}
            <span className="hero-highlight-word">
              <span>{hero.headlineHighlight}</span>
              <svg
                className="hero-highlight-svg"
                viewBox="0 0 220 26"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="hero-highlight-stroke"
                  d="M6 17C54 7 136 5 214 14"
                  stroke="#FF8066"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray="320"
                  strokeDashoffset="0"
                />
              </svg>
            </span>
            {hero.headlineAfter}
          </h1>

          <p className="hero-subtitle">{hero.subtitle}</p>

          <div className="hero-actions">
            <a
              href="#work"
              className="scrap-btn scrap-btn--coral"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#work");
              }}
            >
              <span>{hero.primaryCta}</span>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href="#contact"
              className="scrap-btn scrap-btn--peach"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#contact");
              }}
            >
              <span>{hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Central Cut-Out Portrait & Scrapbook Stickers */}
        <div className="hero-visual-col">
          <div className="hero-portrait-stage">
            {/* Background coral blob & dashed scrapbook ring */}
            <div className="hero-backdrop-shape" aria-hidden="true" />
            <svg
              className="hero-orbit-ring"
              viewBox="0 0 420 420"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="210"
                cy="210"
                r="192"
                stroke="#30221F"
                strokeOpacity="0.22"
                strokeWidth="2"
                strokeDasharray="8 10"
              />
            </svg>

            {/* Decorative stickers around the cutout */}
            <div
              ref={setStickerRef(0)}
              className="hero-sticker hero-sticker--status"
            >
              <span className="status-pulse" aria-hidden="true" />
              <span>{hero.statusSticker}</span>
            </div>

            <div
              ref={setStickerRef(1)}
              className="hero-sticker hero-sticker--role"
            >
              <span className="washi-tape washi-tape--coral" aria-hidden="true" />
              <span className="sticker-role-text">{hero.roleSticker}</span>
            </div>

            <div
              ref={setStickerRef(2)}
              className="hero-sticker hero-sticker--doodle"
              aria-hidden="true"
            >
              <svg viewBox="0 0 64 64" width="54" height="54" fill="none">
                <path
                  d="M32 6L37 24L55 24L40 35L45 53L32 42L19 53L24 35L9 24L27 24L32 6Z"
                  fill="#FCE7B2"
                  stroke="#30221F"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              ref={setStickerRef(3)}
              className="hero-sticker hero-sticker--note"
              aria-hidden="true"
            >
              <svg
                className="note-arrow"
                viewBox="0 0 70 46"
                width="62"
                height="40"
                fill="none"
              >
                <path
                  d="M64 8C42 4 22 14 10 38M10 38L8 25M10 38L22 33"
                  stroke="#30221F"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="hand-note">
                {hero.portraitUrl ? hero.cornerNote : hero.portraitNote}
              </span>
            </div>

            {/* Central Portrait Cut-Out Card */}
            <div className="hero-portrait-tilt-wrap" ref={portraitWrapRef}>
              {hero.portraitUrl ? (
                <div className="hero-cutout-photo-frame">
                  <img
                    src={hero.portraitUrl}
                    alt={hero.portraitAlt}
                    width="360"
                    height="420"
                    fetchPriority="high"
                    className="hero-portrait-img"
                  />
                </div>
              ) : (
                <figure className="hero-portrait-placeholder">
                  <span
                    className="washi-tape hero-placeholder-tape"
                    aria-hidden="true"
                  />
                  <div className="placeholder-cutout-inner">
                    <svg
                      viewBox="0 0 260 280"
                      className="placeholder-cutout-svg"
                      role="img"
                      aria-label="Placeholder frame for your transparent cut-out portrait"
                    >
                      {/* Die-cut sticker border silhouette */}
                      <path
                        d="M130 22C168 22 194 49 194 88C194 117 177 141 158 151C198 164 226 198 228 248H32C34 198 62 164 102 151C83 141 66 117 66 88C66 49 92 22 130 22Z"
                        fill="#FFFFFF"
                        stroke="#30221F"
                        strokeWidth="4"
                        strokeDasharray="8 6"
                      />
                      {/* Warm peach inner silhouette */}
                      <circle
                        cx="130"
                        cy="88"
                        r="48"
                        fill="#FFE5D9"
                        stroke="#30221F"
                        strokeWidth="3"
                      />
                      <path
                        d="M54 242C57 195 89 166 130 166C171 166 203 195 206 242H54Z"
                        fill="#FF8066"
                        stroke="#30221F"
                        strokeWidth="3"
                      />
                      {/* Minimalist collar & scarf detail */}
                      <path
                        d="M106 168L130 192L154 168"
                        fill="#FFF9F5"
                        stroke="#30221F"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      {/* Friendly cursor-tracking sticker eyes on placeholder silhouette */}
                      <g className="placeholder-eyes">
                        <ellipse
                          cx="113"
                          cy="86"
                          rx="9"
                          ry="10"
                          fill="#FFFFFF"
                          stroke="#30221F"
                          strokeWidth="2.5"
                        />
                        <ellipse
                          cx="147"
                          cy="86"
                          rx="9"
                          ry="10"
                          fill="#FFFFFF"
                          stroke="#30221F"
                          strokeWidth="2.5"
                        />
                        <circle
                          ref={leftPupilRef}
                          cx="113"
                          cy="86"
                          r="4.2"
                          fill="#30221F"
                        />
                        <circle
                          ref={rightPupilRef}
                          cx="147"
                          cy="86"
                          r="4.2"
                          fill="#30221F"
                        />
                        {/* Friendly smile curve */}
                        <path
                          d="M119 107C124 114 136 114 141 107"
                          stroke="#30221F"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </g>
                    </svg>

                    <figcaption className="placeholder-caption">
                      <span className="placeholder-badge">
                        Portrait Cut-Out Slot
                      </span>
                      <span className="placeholder-hint">
                        Set <code>portraitUrl</code> in{" "}
                        <code>portfolioData.js</code>
                      </span>
                    </figcaption>
                  </div>
                </figure>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Down Indicator */}
      <button
        type="button"
        className="hero-scroll-btn"
        aria-label="Scroll down to About section"
        onClick={() => scrollTo("#about")}
      >
        <span className="hand-note">scroll to explore</span>
        <span className="hero-scroll-arrow" aria-hidden="true">
          <svg viewBox="0 0 28 36" width="24" height="30" fill="none">
            <path
              d="M14 3V30M14 30L6 21M14 30L22 21"
              stroke="#30221F"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 4"
            />
          </svg>
        </span>
      </button>
    </section>
  );
}

export default Hero;
