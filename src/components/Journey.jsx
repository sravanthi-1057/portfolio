import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import "./Journey.css";

function MilestoneThumb({ type }) {
  switch (type) {
    case "Education":
      return (
        <svg viewBox="0 0 120 76" fill="none" aria-hidden="true">
          <rect width="120" height="76" rx="8" fill="#FFE5D9" />
          <path
            d="M60 18L98 34L60 50L22 34L60 18Z"
            fill="#FFF9F5"
            stroke="#30221F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M40 42V55C40 59 49 63 60 63C71 63 80 59 80 55V42"
            stroke="#30221F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M92 38V56" stroke="#FF8066" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "Learning":
      return (
        <svg viewBox="0 0 120 76" fill="none" aria-hidden="true">
          <rect width="120" height="76" rx="8" fill="#FFF4D8" />
          <rect
            x="24"
            y="14"
            width="72"
            height="48"
            rx="8"
            fill="#FFF9F5"
            stroke="#30221F"
            strokeWidth="2.5"
          />
          <path
            d="M48 30L38 38L48 46M72 30L82 38L72 46M64 26L56 50"
            stroke="#FF8066"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Experience":
      return (
        <svg viewBox="0 0 120 76" fill="none" aria-hidden="true">
          <rect width="120" height="76" rx="8" fill="#DCF3E6" />
          <rect
            x="28"
            y="24"
            width="64"
            height="40"
            rx="8"
            fill="#FFF9F5"
            stroke="#30221F"
            strokeWidth="2.5"
          />
          <path
            d="M46 24V18C46 15.8 47.8 14 50 14H70C72.2 14 74 15.8 74 18V24"
            stroke="#30221F"
            strokeWidth="2.5"
          />
          <path d="M28 40H92" stroke="#30221F" strokeWidth="2.5" />
          <circle cx="60" cy="40" r="5" fill="#FF8066" stroke="#30221F" strokeWidth="2" />
        </svg>
      );
    case "Achievement":
      return (
        <svg viewBox="0 0 120 76" fill="none" aria-hidden="true">
          <rect width="120" height="76" rx="8" fill="#DFF0FC" />
          <path
            d="M60 14L66 28L81 30L70 40L73 55L60 47L47 55L50 40L39 30L54 28L60 14Z"
            fill="#FCE7B2"
            stroke="#30221F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="24" r="4" fill="#FF8066" />
          <circle cx="94" cy="52" r="4" fill="#FF8066" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 76" fill="none" aria-hidden="true">
          <rect width="120" height="76" rx="8" fill="#FFE5D9" />
          <circle
            cx="60"
            cy="38"
            r="22"
            fill="#FFF9F5"
            stroke="#30221F"
            strokeWidth="2.5"
          />
          <path
            d="M68 30L63 43L50 48L55 35L68 30Z"
            fill="#FF8066"
            stroke="#30221F"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

const ROAD_PATH_D =
  "M 110 20 C 185 110, 185 170, 110 250 C 35 330, 35 390, 110 470 C 185 550, 185 610, 110 690 C 35 770, 35 840, 110 920 C 145 960, 130 980, 110 990";

function Journey() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const roadLayerRef = useRef(null);
  const progressPathRef = useRef(null);
  const avatarRef = useRef(null);

  const { journey } = portfolioData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const path = progressPathRef.current;
        const avatar = avatarRef.current;
        const roadLayer = roadLayerRef.current;

        if (path && avatar && roadLayer) {
          const totalLength = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: totalLength,
            strokeDashoffset: totalLength,
          });

          const placeAvatar = (progress) => {
            const clamped = gsap.utils.clamp(0, 1, progress);
            const dist = clamped * totalLength;
            const pt = path.getPointAtLength(dist);
            const nextPt = path.getPointAtLength(
              Math.min(totalLength, dist + 6)
            );
            const dx = nextPt.x - pt.x;
            const tilt = gsap.utils.clamp(-14, 14, dx * 1.4);

            const layerW = roadLayer.clientWidth;
            const layerH = roadLayer.clientHeight;
            const xPx = (pt.x / 220) * layerW;
            const yPx = (pt.y / 1000) * layerH;

            gsap.set(path, {
              strokeDashoffset: totalLength * (1 - clamped),
            });
            gsap.set(avatar, {
              x: xPx,
              y: yPx,
              rotation: tilt,
            });
          };

          placeAvatar(0.02);

          ScrollTrigger.create({
            trigger: trackRef.current,
            start: "top 68%",
            end: "bottom 68%",
            scrub: 0.35,
            onUpdate: (self) => placeAvatar(self.progress),
            onRefresh: (self) => placeAvatar(self.progress),
          });
        }

        // Reveal each milestone Polaroid & note card on scroll
        const cards = gsap.utils.toArray(".journey-item");
        cards.forEach((card) => {
          gsap.from(card, {
            y: 34,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="journey"
      className="section-shell journey-section"
      ref={sectionRef}
      tabIndex={-1}
    >
      <div className="section-inner">
        <div className="section-header">
          <span className="section-eyebrow">{journey.eyebrow}</span>
          <h2 className="section-title">{journey.title}</h2>
          <p className="section-subtitle">{journey.subtitle}</p>
        </div>

        <div className="journey-track" ref={trackRef}>
          {/* Winding SVG Road + Moving Traveler Avatar */}
          <div
            className="journey-road-layer"
            ref={roadLayerRef}
            aria-hidden="true"
          >
            <svg
              className="journey-road-svg"
              viewBox="0 0 220 1000"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Road border / outer ribbon */}
              <path
                d={ROAD_PATH_D}
                stroke="#30221F"
                strokeWidth="30"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Warm peach road base */}
              <path
                d={ROAD_PATH_D}
                stroke="#FFE5D9"
                strokeWidth="24"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Dashed road centerline */}
              <path
                d={ROAD_PATH_D}
                stroke="#30221F"
                strokeOpacity="0.28"
                strokeWidth="3"
                strokeDasharray="10 12"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Coral progress trail drawn on scroll */}
              <path
                ref={progressPathRef}
                d={ROAD_PATH_D}
                stroke="#FF8066"
                strokeWidth="8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Little scrapbook traveler avatar moving along the road */}
            <div className="journey-avatar" ref={avatarRef}>
              <svg viewBox="0 0 44 44" width="38" height="38" fill="none">
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="#FF8066"
                  stroke="#30221F"
                  strokeWidth="3"
                />
                <circle cx="22" cy="18" r="7.5" fill="#FFF9F5" stroke="#30221F" strokeWidth="2.4" />
                <circle cx="19.5" cy="17.5" r="1.4" fill="#30221F" />
                <circle cx="24.5" cy="17.5" r="1.4" fill="#30221F" />
                <path
                  d="M19.5 20.5C20.5 22 23.5 22 24.5 20.5"
                  stroke="#30221F"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 34C14 28.5 17.8 26.5 22 26.5C26.2 26.5 30 28.5 32 34"
                  fill="#FCE7B2"
                  stroke="#30221F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Milestones List */}
          <ol className="journey-list">
            {journey.milestones.map((item, index) => (
              <li
                key={item.id}
                className={`journey-item journey-item--${item.side}`}
              >
                <div className="journey-card">
                  {/* Polaroid Mini Card */}
                  <div className="journey-polaroid">
                    <span
                      className={`washi-tape journey-tape${
                        index % 2 === 1 ? " washi-tape--coral" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <div className="journey-polaroid-frame">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.caption}
                          loading="lazy"
                          width="120"
                          height="76"
                        />
                      ) : (
                        <MilestoneThumb type={item.type} />
                      )}
                    </div>
                    <span className="journey-polaroid-cap hand-note">
                      {item.caption}
                    </span>
                  </div>

                  {/* Milestone Content */}
                  <div className="journey-card-body">
                    <div className="journey-badges">
                      <span
                        className="journey-type-pill"
                        style={{ backgroundColor: item.badgeColor }}
                      >
                        {item.type}
                      </span>
                      <span className="journey-date">{item.date}</span>
                    </div>

                    <h3 className="journey-title">{item.title}</h3>
                    <p className="journey-org">{item.organization}</p>
                    <p className="journey-desc">{item.description}</p>

                    <div className="journey-sticky-note">
                      <span className="hand-note">✎ {item.note}</span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Journey;
