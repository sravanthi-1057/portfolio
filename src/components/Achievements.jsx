import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import "./Achievements.css";

const CARD_ROTATIONS = [-2, 1.5, -1.5, 2];

function CheckSeal() {
  return (
    <span className="cert-seal-badge" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path
          d="M5.5 12.5L10 17L18.5 7.5"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(
    window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay()
  );
}

function CertificateModal({ certificate, onClose }) {
  const dialogRef = useRef(null);
  const closingRef = useRef(false);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closingRef.current) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced || supportsTopLayerExit()) {
      dialog.close();
      onClose();
      return;
    }

    closingRef.current = true;
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    Promise.race([
      Promise.allSettled(animations.map((a) => a.finished)),
      new Promise((resolve) => setTimeout(resolve, 450)),
    ]).then(() => {
      dialog.removeAttribute("data-closing");
      closingRef.current = false;
      if (dialog.open) dialog.close();
      onClose();
    });
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (certificate && !dialog.open) {
      closingRef.current = false;
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    } else if (!certificate && dialog.open) {
      dialog.close();
    }

    const handleCancel = (event) => {
      event.preventDefault();
      requestClose();
    };

    dialog.addEventListener("cancel", handleCancel);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
    };
  }, [certificate, requestClose]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      requestClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="cert-modal"
      aria-labelledby="cert-modal-title"
      onClick={handleBackdropClick}
    >
      {certificate && (
        <div className="cert-modal-card">
          <header className="cert-modal-header">
            <h3 id="cert-modal-title" className="cert-modal-title">
              {certificate.title}
            </h3>

            <button
              type="button"
              className="cert-modal-close"
              onClick={requestClose}
              aria-label="Close certificate preview"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </header>

          <div className="cert-modal-media">
            {certificate.isPdf ? (
              <iframe
                src={certificate.fileUrl}
                title={`${certificate.title} PDF`}
                className="cert-modal-pdf"
              />
            ) : (
              <img
                src={certificate.fileUrl}
                alt={certificate.title}
                className="cert-modal-image"
              />
            )}
          </div>

          <footer className="cert-modal-actions">
            <a
              href={certificate.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-modal-btn cert-modal-btn--primary"
            >
              <span>View full certificate</span>
              <span aria-hidden="true">↗</span>
            </a>
          </footer>
        </div>
      )}
    </dialog>
  );
}

function Achievements() {
  const sectionRef = useRef(null);
  const wavyPathRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  const { achievements } = portfolioData;
  const certificates = achievements.certificates || [];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".certs-header",
            start: "top 84%",
            once: true,
          },
        });

        headerTl
          .from(".certs-badge", {
            y: 12,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          })
          .from(
            ".certs-heading",
            {
              y: 22,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.32"
          );

        if (wavyPathRef.current) {
          const length = wavyPathRef.current.getTotalLength();
          gsap.set(wavyPathRef.current, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          headerTl.to(
            wavyPathRef.current,
            {
              strokeDashoffset: 0,
              duration: 0.72,
              ease: "power2.inOut",
            },
            "-=0.25"
          );
        }

        if (certificates.length > 0) {
          gsap.from(".cert-card-slot", {
            y: 28,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".certs-grid",
              start: "top 84%",
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [certificates.length] }
  );

  return (
    <section
      id="achievements"
      className="section-shell certs-section"
      ref={sectionRef}
      tabIndex={-1}
    >
      <div className="section-inner">
        <div className="certs-header">
          <span className="certs-badge">{achievements.badge}</span>

          <div className="certs-title-wrap">
            <h2 className="certs-heading">{achievements.title}</h2>
            <svg
              className="certs-wavy-underline"
              viewBox="0 0 260 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                ref={wavyPathRef}
                d="M4 11C22 4 40 16 58 10C76 4 94 16 112 10C130 4 148 16 166 10C184 4 202 16 220 10C234 5 246 11 256 9"
                stroke="#FF7F66"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {certificates.length > 0 ? (
          <ul className="certs-grid" aria-label="Uploaded certificates">
            {certificates.map((cert, index) => {
              const tilt = CARD_ROTATIONS[index % CARD_ROTATIONS.length];
              const previewImage = cert.isPdf ? cert.thumbUrl : cert.fileUrl;

              return (
                <li
                  key={cert.id}
                  className="cert-card-slot"
                  style={{ "--card-tilt": `${tilt}deg` }}
                >
                  <div className="cert-card">
                    <div className="cert-card-inner">
                      <div className="cert-media-box">
                        {previewImage ? (
                          <img
                            src={previewImage}
                            alt={cert.title}
                            loading="lazy"
                            className="cert-media-img"
                          />
                        ) : (
                          <iframe
                            src={`${cert.fileUrl}#page=1&view=Fit&toolbar=0&navpanes=0&scrollbar=0`}
                            title={cert.title}
                            tabIndex={-1}
                            aria-hidden="true"
                            className="cert-media-pdf"
                          />
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="cert-card-hitarea"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`View certificate: ${cert.title}`}
                    />

                    <CheckSeal />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="certs-empty-note">
            Certificates will appear here automatically once image or PDF files
            are added to <code>public/certificates/</code>.
          </p>
        )}
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}

export default Achievements;
