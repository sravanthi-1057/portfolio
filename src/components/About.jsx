import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import "./About.css";

function PolaroidIllustration({ type }) {
  switch (type) {
    case "workspace":
      return (
        <svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          <rect width="280" height="210" rx="12" fill="#FFE5D9" />
          {/* Desk */}
          <rect x="20" y="156" width="240" height="16" rx="8" fill="#30221F" />
          {/* Monitor / Laptop */}
          <rect
            x="72"
            y="46"
            width="136"
            height="94"
            rx="10"
            fill="#FFF9F5"
            stroke="#30221F"
            strokeWidth="3.5"
          />
          <rect x="86" y="60" width="54" height="10" rx="5" fill="#FF8066" />
          <rect x="86" y="78" width="96" height="8" rx="4" fill="#30221F" fillOpacity="0.2" />
          <rect x="86" y="94" width="76" height="8" rx="4" fill="#30221F" fillOpacity="0.2" />
          <rect x="86" y="112" width="44" height="14" rx="7" fill="#FCE7B2" stroke="#30221F" strokeWidth="2.5" />
          <path d="M58 140H222L232 156H48L58 140Z" fill="#FF8066" stroke="#30221F" strokeWidth="3" />
          {/* Coffee mug */}
          <rect x="218" y="118" width="26" height="28" rx="6" fill="#FFF9F5" stroke="#30221F" strokeWidth="3" />
          <path d="M244 124H250C254 124 254 138 250 138H244" stroke="#30221F" strokeWidth="3" />
          {/* Little steam & sparkle */}
          <path d="M226 106C226 98 234 98 234 90" stroke="#30221F" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="44" cy="54" r="10" fill="#FCE7B2" stroke="#30221F" strokeWidth="2.5" />
        </svg>
      );
    case "sketchbook":
      return (
        <svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          <rect width="280" height="210" rx="12" fill="#FFF4D8" />
          {/* Open notebook */}
          <rect
            x="42"
            y="38"
            width="196"
            height="132"
            rx="12"
            fill="#FFFFFF"
            stroke="#30221F"
            strokeWidth="3.5"
          />
          <line x1="140" y1="38" x2="140" y2="170" stroke="#30221F" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Wireframe boxes on left page */}
          <rect x="58" y="56" width="66" height="40" rx="8" fill="#FFE5D9" stroke="#30221F" strokeWidth="2.5" />
          <line x1="58" y1="110" x2="120" y2="110" stroke="#30221F" strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="124" x2="108" y2="124" stroke="#30221F" strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="146" r="10" fill="#FF8066" stroke="#30221F" strokeWidth="2.5" />
          <circle cx="98" cy="146" r="10" fill="#DCF3E6" stroke="#30221F" strokeWidth="2.5" />
          {/* Doodle star & curve on right page */}
          <path
            d="M162 128C174 96 196 84 218 72"
            stroke="#FF8066"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M190 54L194 66L206 68L196 76L199 88L190 81L181 88L184 76L174 68L186 66L190 54Z"
            fill="#FCE7B2"
            stroke="#30221F"
            strokeWidth="2.5"
          />
          {/* Pencil */}
          <rect x="164" y="138" width="62" height="14" rx="4" transform="rotate(-12 164 138)" fill="#FF8066" stroke="#30221F" strokeWidth="2.5" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          <rect width="280" height="210" rx="12" fill="#DCF3E6" />
          {/* Floating code window */}
          <rect x="44" y="36" width="192" height="134" rx="14" fill="#FFF9F5" stroke="#30221F" strokeWidth="3.5" />
          <circle cx="64" cy="54" r="5" fill="#FF8066" />
          <circle cx="80" cy="54" r="5" fill="#FCE7B2" />
          <circle cx="96" cy="54" r="5" fill="#48B67A" />
          <line x1="44" y1="70" x2="236" y2="70" stroke="#30221F" strokeWidth="2.5" />
          <rect x="64" y="88" width="66" height="12" rx="6" fill="#FF8066" />
          <rect x="138" y="88" width="52" height="12" rx="6" fill="#FFE5D9" stroke="#30221F" strokeWidth="2" />
          <rect x="64" y="110" width="112" height="10" rx="5" fill="#30221F" fillOpacity="0.22" />
          <rect x="64" y="130" width="84" height="10" rx="5" fill="#30221F" fillOpacity="0.22" />
          {/* Lightning bolt sticker */}
          <path
            d="M214 96L194 128H210L202 154L228 118H211L214 96Z"
            fill="#FCE7B2"
            stroke="#30221F"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          <rect width="280" height="210" rx="12" fill="#DFF0FC" />
          {/* Vintage camera illustration */}
          <rect x="58" y="58" width="164" height="104" rx="18" fill="#FFF9F5" stroke="#30221F" strokeWidth="3.5" />
          <rect x="82" y="42" width="44" height="18" rx="6" fill="#FF8066" stroke="#30221F" strokeWidth="3" />
          <circle cx="140" cy="110" r="34" fill="#FFE5D9" stroke="#30221F" strokeWidth="3.5" />
          <circle cx="140" cy="110" r="20" fill="#30221F" />
          <circle cx="133" cy="103" r="6" fill="#FFFFFF" />
          <rect x="184" y="74" width="22" height="14" rx="4" fill="#FCE7B2" stroke="#30221F" strokeWidth="2.5" />
          <path d="M40 60L46 72L58 74L48 82L51 94L40 87L29 94L32 82L22 74L34 72L40 60Z" fill="#FF8066" stroke="#30221F" strokeWidth="2.2" />
        </svg>
      );
  }
}

const STACK_OFFSETS = [
  { x: 0, y: 0, rotate: -2, scale: 1 },
  { x: 16, y: 12, rotate: 4, scale: 0.965 },
  { x: -14, y: 22, rotate: -5.5, scale: 0.93 },
  { x: 10, y: 30, rotate: 6.5, scale: 0.895 },
];

function About() {
  const sectionRef = useRef(null);
  const stackRef = useRef(null);
  const cardRefs = useRef([]);
  const storyRef = useRef(null);

  const { about } = portfolioData;
  const totalCards = about.cards.length;

  // Store visual stack order as array of card indices (order[0] is on top)
  const [order, setOrder] = useState(() =>
    about.cards.map((_, idx) => idx)
  );

  const activeCardIndex = order[0];
  const activeCard = about.cards[activeCardIndex];

  const bringToFront = (targetCardIndex) => {
    setOrder((prev) => {
      if (prev[0] === targetCardIndex) return prev;
      const rest = prev.filter((idx) => idx !== targetCardIndex);
      return [targetCardIndex, ...rest];
    });
  };

  const cycleNext = () => {
    setOrder((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const cyclePrev = () => {
    setOrder((prev) => {
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });
  };

  // Animate stack positions & setup GSAP Draggable on the top card
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const topCardIndex = order[0];
    const topCardEl = cardRefs.current[topCardIndex];

    order.forEach((cardIndex, stackPos) => {
      const el = cardRefs.current[cardIndex];
      if (!el) return;
      const preset = STACK_OFFSETS[stackPos] || STACK_OFFSETS[STACK_OFFSETS.length - 1];

      el.style.zIndex = String(totalCards - stackPos);

      if (reduced) {
        gsap.set(el, {
          x: preset.x,
          y: preset.y,
          rotation: preset.rotate,
          scale: preset.scale,
        });
      } else {
        gsap.to(el, {
          x: preset.x,
          y: preset.y,
          rotation: preset.rotate,
          scale: preset.scale,
          duration: 0.45,
          ease: "back.out(1.4)",
          overwrite: "auto",
        });
      }
    });

    if (!topCardEl) return undefined;

    const draggables = Draggable.create(topCardEl, {
      type: "x,y",
      dragResistance: 0.15,
      minimumMovement: 6,
      allowNativeTouchScrolling: true,
      onDrag() {
        gsap.to(topCardEl, {
          rotation: gsap.utils.clamp(-14, 14, this.x * 0.08),
          duration: 0.1,
          overwrite: "auto",
        });
      },
      onDragEnd() {
        const threshold = 72;
        if (Math.abs(this.x) > threshold || Math.abs(this.y) > threshold) {
          cycleNext();
        } else {
          gsap.to(topCardEl, {
            x: 0,
            y: 0,
            rotation: STACK_OFFSETS[0].rotate,
            duration: reduced ? 0 : 0.45,
            ease: "back.out(1.7)",
          });
        }
      },
    });

    return () => {
      draggables.forEach((d) => d.kill());
    };
  }, [order, totalCards]);

  // Animate story text smoothly whenever active card changes
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !storyRef.current) return;

    gsap.fromTo(
      storyRef.current,
      { y: 12, opacity: 0.35 },
      { y: 0, opacity: 1, duration: 0.38, ease: "power2.out", clearProps: "transform" }
    );
  }, [activeCardIndex]);

  // Scroll-in entrance for the section
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-header > *", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      className="section-shell about-section"
      ref={sectionRef}
      tabIndex={-1}
    >
      <div className="section-inner">
        <div className="section-header about-header">
          <span className="section-eyebrow">{about.eyebrow}</span>
          <h2 className="section-title">{about.title}</h2>
          <p className="section-subtitle">{about.subtitle}</p>
        </div>

        <div className="about-layout">
          {/* Interactive Photo Stack */}
          <div className="about-stack-col">
            <div className="stack-hint">
              <span className="hand-note">drag or click a polaroid!</span>
              <svg
                aria-hidden="true"
                width="48"
                height="28"
                viewBox="0 0 48 28"
                fill="none"
              >
                <path
                  d="M4 6C18 4 30 12 40 24M40 24L30 22M40 24L41 14"
                  stroke="#30221F"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="photo-stack" ref={stackRef}>
              {about.cards.map((card, index) => {
                const isTop = order[0] === index;
                return (
                  <article
                    key={card.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={`polaroid-card${isTop ? " is-top" : ""}`}
                    onClick={() => {
                      if (isTop) {
                        cycleNext();
                      } else {
                        bringToFront(index);
                      }
                    }}
                  >
                    <span
                      className={`washi-tape polaroid-tape${
                        index % 2 === 1 ? " washi-tape--coral" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <div className="polaroid-media">
                      {card.imageUrl ? (
                        <img
                          src={card.imageUrl}
                          alt={card.imageAlt}
                          loading="lazy"
                          width="280"
                          height="210"
                          className="polaroid-photo"
                        />
                      ) : (
                        <PolaroidIllustration type={card.illustration} />
                      )}
                    </div>
                    <div className="polaroid-footer">
                      <span className="polaroid-caption hand-note">
                        {card.caption}
                      </span>
                      <span className="polaroid-stamp">{card.year}</span>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Accessible controls for flipping through the stack */}
            <div className="stack-controls" aria-label="Photo stack navigation">
              <button
                type="button"
                className="stack-nav-btn"
                onClick={cyclePrev}
                aria-label="Previous scrapbook card"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M15 6L9 12L15 18"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="stack-tabs" role="tablist" aria-label="About chapters">
                {about.cards.map((card, index) => {
                  const selected = index === activeCardIndex;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`stack-tab-pill${selected ? " is-active" : ""}`}
                      onClick={() => bringToFront(index)}
                    >
                      {card.tabLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="stack-nav-btn"
                onClick={cycleNext}
                aria-label="Next scrapbook card"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Dynamic Story Panel */}
          <div className="about-story-col">
            <div className="story-notebook-card" ref={storyRef}>
              <div className="story-meta-row">
                <span className="story-chapter-tag">{activeCard.chapter}</span>
                <span className="story-role-pill">{activeCard.role}</span>
              </div>

              <h3 className="story-headline">{activeCard.headline}</h3>
              <p className="story-description">{activeCard.description}</p>

              <ul className="story-highlights" aria-label="Chapter highlights">
                {activeCard.highlights.map((item) => (
                  <li key={item} className="story-highlight-chip">
                    <span aria-hidden="true">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="story-footnote">
                <span className="hand-note">
                  Card {activeCardIndex + 1} of {totalCards} — editable in{" "}
                  <code>src/data/portfolioData.js</code>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
