import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import "./Achievements.css";

function CertificateIllustration({ sealColor, issuerCode }) {
  return (
    <div className="cert-art-banner" aria-hidden="true">
      <div className="cert-art-lines">
        <span className="cert-line cert-line--long" />
        <span className="cert-line cert-line--short" />
        <span className="cert-line cert-line--mid" />
      </div>
      <div className="cert-seal" style={{ backgroundColor: sealColor }}>
        <span>{issuerCode}</span>
      </div>
    </div>
  );
}

function Achievements() {
  const sectionRef = useRef(null);
  const counterRefs = useRef([]);

  const { achievements } = portfolioData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Animate stat counters when scrolled into view
        achievements.stats.forEach((stat, index) => {
          const el = counterRefs.current[index];
          if (!el) return;

          const counterProxy = { value: 0 };
          gsap.to(counterProxy, {
            value: stat.value,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".stats-grid",
              start: "top 86%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = String(Math.round(counterProxy.value));
            },
          });
        });

        // Stagger stat cards & certificate keepsakes into view
        gsap.from(".stat-card", {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from(".cert-card", {
          y: 34,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".certs-grid",
            start: "top 84%",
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
      id="achievements"
      className="section-shell achievements-section"
      ref={sectionRef}
      tabIndex={-1}
    >
      <div className="section-inner">
        <div className="section-header">
          <span className="section-eyebrow">{achievements.eyebrow}</span>
          <h2 className="section-title">{achievements.title}</h2>
          <p className="section-subtitle">{achievements.subtitle}</p>
        </div>

        {/* Animated Stat Counters */}
        <ul className="stats-grid" aria-label="Portfolio highlights statistics">
          {achievements.stats.map((stat, index) => (
            <li key={stat.id} className="stat-card">
              <div className="stat-value-row">
                <span
                  ref={(el) => {
                    counterRefs.current[index] = el;
                  }}
                  className="stat-number"
                >
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="stat-suffix">{stat.suffix}</span>
                )}
              </div>
              <p className="stat-label">{stat.label}</p>
            </li>
          ))}
        </ul>

        {/* Certificates & Awards Grid */}
        <div className="certs-grid">
          {achievements.certificates.map((cert, index) => (
            <article key={cert.id} className="cert-card">
              <span
                className={`washi-tape cert-tape${
                  index % 2 === 0 ? " washi-tape--coral" : " washi-tape--peach"
                }`}
                aria-hidden="true"
              />

              <div className="cert-preview">
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    width="480"
                    height="240"
                    className="cert-image"
                  />
                ) : (
                  <CertificateIllustration
                    sealColor={cert.sealColor}
                    issuerCode={cert.issuerCode}
                  />
                )}
              </div>

              <div className="cert-body">
                <div className="cert-issuer-row">
                  <span
                    className="issuer-logo-badge"
                    style={{ backgroundColor: cert.sealColor }}
                    aria-hidden="true"
                  >
                    {cert.issuerCode}
                  </span>
                  <div className="issuer-meta">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-date">{cert.date}</span>
                  </div>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-summary">{cert.summary}</p>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                    aria-label={`View credential for ${cert.title} (opens in new tab)`}
                  >
                    <span>View Credential</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
