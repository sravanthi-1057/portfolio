import { useEffect, useRef, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { useScroll } from "../context/scrollContext";
import "./Navbar.css";

function Navbar() {
  const { scrollTo } = useScroll();
  const [activeId, setActiveId] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Track page scroll for subtle header lift + IntersectionObserver scrollspy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = portfolioData.navLinks.map((link) =>
      link.href.replace("#", "")
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Close mobile menu on Escape or click outside
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setActiveId(href);
    setMenuOpen(false);
    scrollTo(href, { focusTarget: false });
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a href="#home" className="skip-link visually-hidden">
        Skip to content
      </a>

      <div className="header-inner">
        <a
          href="#home"
          className="brand-link"
          onClick={(event) => handleLinkClick(event, "#home")}
        >
          <span className="brand-badge" aria-hidden="true">
            <svg viewBox="0 0 28 28" width="22" height="22" fill="none">
              <path
                d="M14 2L16.7 10.6L25.5 11.2L18.7 16.8L20.9 25.5L14 20.5L7.1 25.5L9.3 16.8L2.5 11.2L11.3 10.6L14 2Z"
                fill="#FF8066"
                stroke="#30221F"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-name">{portfolioData.brand.name}</span>
            <span className="brand-tag">{portfolioData.brand.tag}</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary" ref={navRef}>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav-list"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-toggle-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                {menuOpen ? (
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7H20M4 12H20M4 17H14"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </span>
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>

          <ul
            id="primary-nav-list"
            className={`nav-list${menuOpen ? " is-open" : ""}`}
          >
            {portfolioData.navLinks.map((link) => {
              const isActive = activeId === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => handleLinkClick(event, link.href)}
                  >
                    <span className="nav-dot" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
