import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import "./Projects.css";

function ProjectMockup({ project }) {
  return (
    <div
      className="project-mockup"
      style={{ backgroundColor: project.surface }}
      aria-hidden="true"
    >
      {/* Top browser dots */}
      <div className="mockup-bar">
        <span className="mockup-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mockup-pill" />
      </div>

      {/* Distinct abstract UI composition */}
      <div className="mockup-canvas">
        <div
          className="mockup-hero-block"
          style={{ backgroundColor: project.accent }}
        >
          <span className="mockup-mini-badge">{project.number}</span>
        </div>
        <div className="mockup-rows">
          <span className="mockup-line mockup-line--wide" />
          <span className="mockup-line mockup-line--mid" />
          <div className="mockup-mini-cards">
            <span style={{ backgroundColor: project.accent }} />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);

  const { projects } = portfolioData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop/Tablet: animate from scattered desk positions into tidy grid on scroll
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = cardRefs.current.filter(Boolean);
          if (cards.length === 0) return;

          cards.forEach((card, index) => {
            const item = projects.items[index];
            gsap.set(card, {
              x: item.initialX,
              y: item.initialY,
              rotation: item.initialTilt,
            });
          });

          gsap.to(cards, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 86%",
              end: "top 34%",
              scrub: 0.75,
            },
          });
        }
      );

      // Mobile: clean gentle vertical reveal without horizontal offsets
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = cardRefs.current.filter(Boolean);
          cards.forEach((card) => {
            gsap.from(card, {
              y: 28,
              opacity: 0,
              duration: 0.55,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            });
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      className="section-shell projects-section"
      ref={sectionRef}
      tabIndex={-1}
    >
      <div className="section-inner">
        <div className="projects-header-row">
          <div className="section-header">
            <span className="section-eyebrow">{projects.eyebrow}</span>
            <h2 className="section-title">{projects.title}</h2>
            <p className="section-subtitle">{projects.subtitle}</p>
          </div>

          <div className="projects-desk-note" aria-hidden="true">
            <span className="hand-note">{projects.handNote}</span>
          </div>
        </div>

        <div className="projects-grid" ref={gridRef}>
          {projects.items.map((project, index) => (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="project-card"
            >
              <span
                className={`washi-tape project-tape${
                  index % 2 === 0 ? " washi-tape--peach" : " washi-tape--coral"
                }`}
                aria-hidden="true"
              />

              <div className="project-preview-wrap">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    loading="lazy"
                    width="560"
                    height="336"
                    className="project-screenshot"
                  />
                ) : (
                  <ProjectMockup project={project} />
                )}
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <ul className="project-tags" aria-label={`Technologies used in ${project.title}`}>
                  {project.tags.map((tag) => (
                    <li key={tag} className="project-tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-links">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="scrap-btn scrap-btn--coral project-link-btn"
                    aria-label={`Live demo for ${project.title} (opens in new tab)`}
                  >
                    <span>Live Demo</span>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 17L17 7M17 7H8M17 7V16"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="scrap-btn scrap-btn--paper project-link-btn"
                    aria-label={`GitHub repository for ${project.title} (opens in new tab)`}
                  >
                    <svg
                      aria-hidden="true"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
