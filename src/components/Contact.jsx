import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import { useScroll } from "../context/scrollContext";
import "./Contact.css";

function MailIcon() {
  return (
    <svg
      className="contact-btn-icon"
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <path
        d="M4 7L12 13L20 7"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalArrowIcon() {
  return (
    <svg
      className="contact-btn-arrow"
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Contact() {
  const { scrollTo } = useScroll();
  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const { contact } = portfolioData;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".contact-coral-card",
            start: "top 82%",
            once: true,
          },
        });

        tl.from(".contact-coral-card", {
          y: 36,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
        })
          .from(
            ".contact-badge",
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.45"
          )
          .from(
            ".contact-heading",
            {
              y: 26,
              opacity: 0,
              duration: 0.72,
              ease: "power3.out",
            },
            "-=0.48"
          )
          .from(
            ".say-hi-anchor",
            {
              scale: 0.55,
              y: 12,
              opacity: 0,
              duration: 0.65,
              ease: "back.out(1.8)",
            },
            "-=0.42"
          )
          .from(
            ".contact-description",
            {
              y: 18,
              opacity: 0,
              duration: 0.68,
              ease: "power3.out",
            },
            "-=0.52"
          )
          .from(
            ".contact-email-row",
            {
              y: 18,
              opacity: 0,
              duration: 0.64,
              ease: "power3.out",
            },
            "-=0.48"
          )
          .from(
            ".contact-cta-btn",
            {
              y: 18,
              opacity: 0,
              duration: 0.62,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.45"
          );

        // Continuous 3-second gentle float on speech bubble wrapper
        gsap.to(".say-hi-float", {
          y: -7,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Natural waving rotation strictly on the 👋 emoji
        gsap.to(".say-hi-hand", {
          keyframes: [
            { rotation: 16, duration: 0.24 },
            { rotation: -10, duration: 0.24 },
            { rotation: 14, duration: 0.22 },
            { rotation: 0, duration: 0.28 },
            { rotation: 0, duration: 1.2 },
          ],
          repeat: -1,
          ease: "sine.inOut",
          transformOrigin: "70% 78%",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const tempInput = document.createElement("textarea");
        tempInput.value = contact.email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        success = document.execCommand("copy");
        document.body.removeChild(tempInput);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <section
      id="contact"
      className="section-shell contact-section"
      ref={sectionRef}
      tabIndex={-1}
    >
      <div className="section-inner contact-inner">
        <div className="contact-coral-card">
          <div className="say-hi-anchor" aria-hidden="true">
            <div className="say-hi-float">
              <div className="say-hi-bubble">
                <span>say hi!</span>{" "}
                <span className="say-hi-hand">👋</span>
                <svg
                  className="say-hi-tail"
                  viewBox="0 0 18 14"
                  width="16"
                  height="12"
                  fill="none"
                >
                  <path
                    d="M2 0C3 7 8 11 16 13C11 7 11 3 12 0H2Z"
                    fill="#FFFCF7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="contact-content">
            <span className="contact-badge">{contact.badge}</span>

            <h2 className="contact-heading">{contact.title}</h2>

            <p className="contact-description">{contact.description}</p>

            <div className="contact-email-row">
              <a
                href={`mailto:${contact.email}`}
                className="contact-email-link"
              >
                {contact.email}
              </a>

              <button
                type="button"
                className={`contact-copy-btn${copied ? " is-copied" : ""}`}
                onClick={handleCopyEmail}
                aria-label={
                  copied
                    ? "Email copied to clipboard"
                    : `Copy email address ${contact.email}`
                }
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>

            <p className="visually-hidden" aria-live="polite">
              {copied ? `${contact.email} copied to clipboard.` : ""}
            </p>

            <div className="contact-buttons">
              <a
                href={`mailto:${contact.email}`}
                className="contact-cta-btn contact-cta-btn--solid"
              >
                <span>{contact.ctaLabel}</span>
                <MailIcon />
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-cta-btn contact-cta-btn--outline"
                aria-label="GitHub profile (opens in new tab)"
              >
                <span>GitHub</span>
                <ExternalArrowIcon />
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-cta-btn contact-cta-btn--outline"
                aria-label="LinkedIn profile (opens in new tab)"
              >
                <span>LinkedIn</span>
                <ExternalArrowIcon />
              </a>
            </div>
          </div>
        </div>

        <footer className="site-footer">
          <p className="footer-copyright">{contact.copyright}</p>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={() => scrollTo("#home")}
          >
            <span>Back to top</span>
            <span className="back-to-top-arrow" aria-hidden="true">
              ↑
            </span>
          </button>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
