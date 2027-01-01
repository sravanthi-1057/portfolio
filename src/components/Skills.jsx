import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { portfolioData } from "../data/portfolioData";
import "./Skills.css";

function Skills() {
  const boardRef = useRef(null);
  const stickerRefs = useRef([]);
  const draggablesRef = useRef([]);
  const topZRef = useRef(10);

  const [activeCategory, setActiveCategory] = useState("all");
  const [boardHeight, setBoardHeight] = useState(400);
  const [announcement, setAnnouncement] = useState("");
  const [isShuffled, setIsShuffled] = useState(false);

  const { skills } = portfolioData;

  const categoryColorMap = useMemo(() => {
    const map = {};
    skills.categories.forEach((cat) => {
      map[cat.id] = cat.color;
    });
    return map;
  }, [skills.categories]);

  // Calculate clean tidy grid positions inside the current board width
  const computeTidyLayout = useCallback(() => {
    const board = boardRef.current;
    if (!board) return { positions: [], height: 380 };

    const padding = 20;
    const gapX = 14;
    const gapY = 16;
    const usableWidth = Math.max(board.clientWidth - padding * 2, 220);

    let cursorX = padding;
    let cursorY = padding + 14;
    let rowMaxHeight = 46;
    const positions = [];

    skills.items.forEach((_, index) => {
      const el = stickerRefs.current[index];
      const w = el ? el.offsetWidth : 150;
      const h = el ? el.offsetHeight : 46;

      if (cursorX > padding && cursorX + w > padding + usableWidth) {
        cursorX = padding;
        cursorY += rowMaxHeight + gapY;
        rowMaxHeight = h;
      }

      positions.push({
        x: cursorX,
        y: cursorY,
        rotation: ((index % 5) - 2) * 1.4,
      });

      cursorX += w + gapX;
      rowMaxHeight = Math.max(rowMaxHeight, h);
    });

    const totalHeight = Math.max(cursorY + rowMaxHeight + padding + 44, 340);
    return { positions, height: totalHeight };
  }, [skills.items]);

  // Place stickers initially and refresh bounds on resize
  const applyTidyLayout = useCallback(
    (animate = false) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const { positions, height } = computeTidyLayout();
      setBoardHeight(height);
      setIsShuffled(false);

      positions.forEach((pos, index) => {
        const el = stickerRefs.current[index];
        if (!el) return;

        if (animate && !reduced) {
          gsap.to(el, {
            x: pos.x,
            y: pos.y,
            rotation: pos.rotation,
            scale: 1,
            duration: 0.55,
            delay: index * 0.015,
            ease: "back.out(1.4)",
            overwrite: "auto",
          });
        } else {
          gsap.set(el, {
            x: pos.x,
            y: pos.y,
            rotation: pos.rotation,
            scale: 1,
          });
        }
      });

      requestAnimationFrame(() => {
        draggablesRef.current.forEach((d) => d.applyBounds(boardRef.current));
      });
    },
    [computeTidyLayout]
  );

  // Shuffle stickers organically inside board boundaries
  const handleShuffle = () => {
    const board = boardRef.current;
    if (!board) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const padding = 18;
    const boardW = board.clientWidth;
    const currentH = Math.max(boardHeight, 380);
    setIsShuffled(true);

    skills.items.forEach((_, index) => {
      const el = stickerRefs.current[index];
      if (!el) return;

      const maxX = Math.max(padding, boardW - el.offsetWidth - padding);
      const maxY = Math.max(padding, currentH - el.offsetHeight - padding);

      // Distribute across subtle grid cells + jitter so stickers stay well spread out
      const cols = Math.max(2, Math.floor(boardW / 185));
      const rows = Math.ceil(skills.items.length / cols);
      const shuffledCell = (index * 5 + 3) % skills.items.length;
      const cellCol = shuffledCell % cols;
      const cellRow = Math.floor(shuffledCell / cols);

      const cellW = (maxX - padding) / Math.max(1, cols - 1);
      const cellH = (maxY - padding) / Math.max(1, rows - 1);

      const baseX = padding + cellCol * cellW;
      const baseY = padding + cellRow * cellH;
      const jitterX = (Math.random() - 0.5) * 44;
      const jitterY = (Math.random() - 0.5) * 32;

      const targetX = gsap.utils.clamp(padding, maxX, baseX + jitterX);
      const targetY = gsap.utils.clamp(padding, maxY, baseY + jitterY);
      const targetRot = (Math.random() - 0.5) * 20;

      gsap.to(el, {
        x: targetX,
        y: targetY,
        rotation: targetRot,
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : index * 0.02,
        ease: "back.out(1.5)",
        overwrite: "auto",
      });
    });

    setAnnouncement("Skill stickers shuffled around the board.");
  };

  const handleTidy = () => {
    applyTidyLayout(true);
    setAnnouncement("Skill stickers arranged into a tidy grid.");
  };

  // Initialize Draggable & responsive ResizeObserver
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return undefined;

    applyTidyLayout(false);

    const created = stickerRefs.current
      .filter(Boolean)
      .map((el) =>
        Draggable.create(el, {
          type: "x,y",
          bounds: board,
          minimumMovement: 4,
          allowNativeTouchScrolling: true,
          onPress() {
            topZRef.current += 1;
            el.style.zIndex = String(topZRef.current);
            gsap.to(el, {
              scale: 1.07,
              duration: 0.16,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
          onRelease() {
            gsap.to(el, {
              scale: 1,
              duration: 0.25,
              ease: "back.out(1.6)",
              overwrite: "auto",
            });
          },
        })[0]
      )
      .filter(Boolean);

    draggablesRef.current = created;

    let lastWidth = board.clientWidth;
    const observer = new ResizeObserver(() => {
      if (Math.abs(board.clientWidth - lastWidth) > 12) {
        lastWidth = board.clientWidth;
        applyTidyLayout(false);
      }
    });
    observer.observe(board);

    return () => {
      observer.disconnect();
      created.forEach((d) => d.kill());
      draggablesRef.current = [];
    };
  }, [applyTidyLayout]);

  // Allow keyboard users to nudge focused stickers with arrow keys
  const handleStickerKeyDown = (event, index) => {
    const el = stickerRefs.current[index];
    const board = boardRef.current;
    if (!el || !board) return;

    const step = 18;
    let dx = 0;
    let dy = 0;
    if (event.key === "ArrowLeft") dx = -step;
    else if (event.key === "ArrowRight") dx = step;
    else if (event.key === "ArrowUp") dy = -step;
    else if (event.key === "ArrowDown") dy = step;
    else return;

    event.preventDefault();
    const curX = Number(gsap.getProperty(el, "x")) || 0;
    const curY = Number(gsap.getProperty(el, "y")) || 0;
    const maxX = Math.max(12, board.clientWidth - el.offsetWidth - 12);
    const maxY = Math.max(12, board.clientHeight - el.offsetHeight - 12);

    topZRef.current += 1;
    el.style.zIndex = String(topZRef.current);

    gsap.to(el, {
      x: gsap.utils.clamp(12, maxX, curX + dx),
      y: gsap.utils.clamp(12, maxY, curY + dy),
      duration: 0.16,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  return (
    <section id="skills" className="section-shell skills-section" tabIndex={-1}>
      <div className="section-inner">
        <div className="skills-top-row">
          <div className="section-header">
            <span className="section-eyebrow">{skills.eyebrow}</span>
            <h2 className="section-title">{skills.title}</h2>
            <p className="section-subtitle">{skills.subtitle}</p>
          </div>

          <div className="skills-actions">
            <button
              type="button"
              className="scrap-btn scrap-btn--coral"
              onClick={handleShuffle}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M16 3H21V8M4 20L21 3M21 16V21H16M15 15L21 21M4 4L9 9"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Shuffle Stickers</span>
            </button>

            <button
              type="button"
              className="scrap-btn scrap-btn--paper"
              onClick={handleTidy}
              disabled={!isShuffled}
            >
              <span>Tidy Grid</span>
            </button>
          </div>
        </div>

        {/* Category filter pills */}
        <div
          className="skills-filter-bar"
          role="group"
          aria-label="Filter skills by category"
        >
          {skills.categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                className={`skill-filter-pill${isSelected ? " is-active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span
                  className="filter-swatch"
                  style={{ backgroundColor: cat.color }}
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Sticker Board */}
        <div
          ref={boardRef}
          className="skills-board"
          style={{ minBlockSize: `${boardHeight}px` }}
        >
          <span className="skills-board-note hand-note" aria-hidden="true">
            grab & drag anywhere inside the pad (or focus + arrow keys)
          </span>

          {skills.items.map((skill, index) => {
            const bgColor = categoryColorMap[skill.category] || "#FFE5D9";
            const isDimmed =
              activeCategory !== "all" && skill.category !== activeCategory;

            return (
              <div
                key={skill.id}
                ref={(el) => {
                  stickerRefs.current[index] = el;
                }}
                role="button"
                tabIndex={0}
                aria-label={`${skill.name}, ${skill.category} skill sticker. Press arrow keys to reposition.`}
                onKeyDown={(event) => handleStickerKeyDown(event, index)}
                className={`skill-sticker${isDimmed ? " is-dimmed" : ""}`}
                style={{ backgroundColor: bgColor }}
              >
                <span className="skill-badge" aria-hidden="true">
                  {skill.badge}
                </span>
                <span className="skill-name">{skill.name}</span>
              </div>
            );
          })}
        </div>

        <p className="visually-hidden" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}

export default Skills;
