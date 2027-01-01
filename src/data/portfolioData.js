/**
 * CENTRALIZED PORTFOLIO CONTENT
 * --------------------------------------------------------------------------
 * Edit this file to replace placeholder copy, images, links, and projects
 * with your own details. Every section reads directly from `portfolioData`.
 *
 * How to add your own photos:
 * 1. Place images inside `portfolio/public/images/` (e.g. `portrait.png`).
 * 2. Set the corresponding `portraitUrl` or `imageUrl` field to `"/images/your-file.png"`.
 */

export const portfolioData = {
  // Preloader (Initial Loading Screen)
  // How to add your circular profile photo:
  // 1. Save your photo in `src/assets/` (e.g. `src/assets/profile.jpg`) and import it at the top of this file:
  //    `import profilePhoto from "../assets/profile.jpg";`
  //    then set `avatarUrl: profilePhoto`
  //    (or save it in `public/images/profile.jpg` and set `avatarUrl: "/images/profile.jpg"`).
  preloader: {
    greeting: "hi, it's Sravanthi!",
    avatarUrl: null,
    avatarAlt: "Portrait of Sravanthi",
  },

  // Navigation & Brand
  brand: {
    name: "Sravanthi", // Replace with your preferred display name or brand
    tag: "scrapbook '27",
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Journey", href: "#journey" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],

  // Hero Section
  hero: {
    eyebrow: "Hello! Welcome to my creative corner",
    greeting: "Hi, I'm Sravanthi",
    headlineBefore: "Building ",
    headlineHighlight: "playful",
    headlineAfter: ", thoughtful digital experiences.",
    subtitle:
      "Placeholder Title — Creative Frontend Developer & UI Explorer. Swap this short bio and drop in your transparent cut-out portrait photo in src/data/portfolioData.js.",
    // Set to e.g. "/images/portrait.png" (transparent background PNG works best for the sticker cutout!)
    portraitUrl: null,
    portraitAlt: "Cut-out portrait of Sravanthi",
    portraitNote: "Drop your transparent .png cutout here!",
    primaryCta: "Explore My Work",
    secondaryCta: "Let's Talk",
    statusSticker: "Open to opportunities",
    roleSticker: "Frontend & Motion",
    cornerNote: "crafted with curiosity + coffee",
  },

  // About Section (Interactive Photo Stack)
  about: {
    eyebrow: "Page 01 • About Me",
    title: "A little scrapbook of who I am",
    subtitle:
      "Click through or drag the stacked polaroids to flip chapters — replace these placeholder cards and photos anytime.",
    cards: [
      {
        id: "intro",
        chapter: "Chapter 01",
        tabLabel: "The Builder",
        role: "Creative Frontend Developer (Placeholder)",
        headline: "Obsessed with tactile interfaces that feel human.",
        description:
          "Use this space to introduce yourself in your own voice. Mention what draws you to web development, the kinds of interfaces you enjoy crafting, and what drives your curiosity.",
        highlights: ["Interactive UI", "Clean Semantics", "Motion Craft"],
        caption: "sketching ideas before writing code",
        year: "Chapter 1",
        theme: "coral",
        // Optional photo: set e.g. "/images/about-1.jpg"
        imageUrl: null,
        imageAlt: "Placeholder workspace and sketchbook illustration",
        illustration: "workspace",
      },
      {
        id: "craft",
        chapter: "Chapter 02",
        tabLabel: "Design Eye",
        role: "Visual Thinker & Prototyper (Placeholder)",
        headline: "Turning rough paper wireframes into fluid components.",
        description:
          "Share how you bridge visual design and engineering — whether you enjoy prototyping micro-interactions, building accessible design systems, or polishing typography.",
        highlights: ["Typography", "Accessible Systems", "Micro-interactions"],
        caption: "wireframes, sticky notes & color swatches",
        year: "Chapter 2",
        theme: "peach",
        imageUrl: null,
        imageAlt: "Placeholder design notebook and palette illustration",
        illustration: "sketchbook",
      },
      {
        id: "curiosity",
        chapter: "Chapter 03",
        tabLabel: "Always Learning",
        role: "Problem Solver & Collaborator (Placeholder)",
        headline: "Learning in public, one experiment at a time.",
        description:
          "Talk about your favorite things to learn right now, side projects you tinker with on weekends, or what teammates say it's like to build alongside you.",
        highlights: ["Rapid Learning", "Team Collaborator", "Creative Coding"],
        caption: "late night experiments & breakthroughs",
        year: "Chapter 3",
        theme: "mint",
        imageUrl: null,
        imageAlt: "Placeholder creative coding notebook illustration",
        illustration: "spark",
      },
      {
        id: "beyond",
        chapter: "Chapter 04",
        tabLabel: "Beyond Code",
        role: "Human Behind the Screen (Placeholder)",
        headline: "Collecting inspiration from everyday life.",
        description:
          "Add personal hobbies that make you memorable to recruiters and collaborators — photography, journaling, music playlists, illustration, or reading.",
        highlights: ["Scrapbooking", "Visual Storytelling", "Coffee Walks"],
        caption: "things that spark creative energy",
        year: "Chapter 4",
        theme: "sky",
        imageUrl: null,
        imageAlt: "Placeholder camera and polaroid hobbies illustration",
        illustration: "camera",
      },
    ],
  },

  // Work / Projects Section
  projects: {
    eyebrow: "Page 02 • Selected Work",
    title: "Projects laid out on my desk",
    subtitle:
      "Scroll to organize these scattered sample cards into a tidy gallery. Replace titles, screenshots, tags, and URLs with your real projects.",
    handNote: "Scroll gently to arrange the desk!",
    items: [
      {
        id: "project-1",
        number: "01",
        title: "Sample Project One — Interactive Web App",
        category: "Frontend • Motion",
        description:
          "Placeholder project summary: describe the user problem you solved, how you designed the interface, and one measurable detail or favorite technical challenge.",
        tags: ["React", "GSAP", "CSS3", "Vite"],
        liveUrl: "https://example.com/project-one",
        githubUrl: "https://github.com/your-username/project-one",
        // Optional screenshot path e.g. "/images/project-1.png"
        imageUrl: null,
        imageAlt: "Mockup preview for Sample Project One",
        accent: "#FF8066",
        surface: "#FFE5D9",
        initialTilt: -5.5,
        initialX: -24,
        initialY: 24,
      },
      {
        id: "project-2",
        number: "02",
        title: "Sample Project Two — Design System & UI Kit",
        category: "UI Architecture",
        description:
          "Placeholder project summary: highlight reusable component architecture, responsive grids, keyboard accessibility, or documentation you built.",
        tags: ["JavaScript", "HTML5", "Accessibility", "Tokens"],
        liveUrl: "https://example.com/project-two",
        githubUrl: "https://github.com/your-username/project-two",
        imageUrl: null,
        imageAlt: "Mockup preview for Sample Project Two",
        accent: "#FCE7B2",
        surface: "#FFF4D8",
        initialTilt: 4.5,
        initialX: 22,
        initialY: -14,
      },
      {
        id: "project-3",
        number: "03",
        title: "Sample Project Three — Full-Stack Utility",
        category: "Full-Stack Concept",
        description:
          "Placeholder project summary: explain the API integration, state management, or database flow behind a practical everyday tool you created.",
        tags: ["React", "Node.js", "REST API", "Responsive UI"],
        liveUrl: "https://example.com/project-three",
        githubUrl: "https://github.com/your-username/project-three",
        imageUrl: null,
        imageAlt: "Mockup preview for Sample Project Three",
        accent: "#DCF3E6",
        surface: "#EEF9F2",
        initialTilt: -3.5,
        initialX: -18,
        initialY: -10,
      },
      {
        id: "project-4",
        number: "04",
        title: "Sample Project Four — Creative Storytelling Page",
        category: "Scroll & SVG Animation",
        description:
          "Placeholder project summary: showcase an experimental editorial site, data visualization, or scroll-choreographed SVG story.",
        tags: ["GSAP ScrollTrigger", "Lenis", "SVG", "Creative Coding"],
        liveUrl: "https://example.com/project-four",
        githubUrl: "https://github.com/your-username/project-four",
        imageUrl: null,
        imageAlt: "Mockup preview for Sample Project Four",
        accent: "#DFF0FC",
        surface: "#EFF7FE",
        initialTilt: 6,
        initialX: 26,
        initialY: 22,
      },
    ],
  },

  // Journey Timeline Section
  journey: {
    eyebrow: "Page 03 • My Journey",
    title: "Stops along the road so far",
    subtitle:
      "Scroll to guide the tiny traveler along the scrapbook map. Replace these sample milestones with your real education, roles, and turning points.",
    milestones: [
      {
        id: "m1",
        type: "Education",
        date: "Year / Range (Placeholder)",
        title: "Education Milestone — Degree or Program",
        organization: "Your University / School Name",
        description:
          "Replace this note with your degree, coursework highlights, or how you first discovered building for the web.",
        note: "where curiosity first clicked!",
        caption: "campus & first lines of HTML",
        imageUrl: null,
        side: "left",
        badgeColor: "#FFE5D9",
      },
      {
        id: "m2",
        type: "Learning",
        date: "Year / Range (Placeholder)",
        title: "Learning Breakthrough — Modern Frontend Stack",
        organization: "Self-Taught / Online Cohort",
        description:
          "Document an important learning chapter — mastering JavaScript, React components, CSS layouts, or animation choreography.",
        note: "built 10+ mini UI experiments",
        caption: "late night debugging logs",
        imageUrl: null,
        side: "right",
        badgeColor: "#FCE7B2",
      },
      {
        id: "m3",
        type: "Experience",
        date: "Year / Range (Placeholder)",
        title: "Experience Milestone — Internship / Project Role",
        organization: "Company or Team Name (Placeholder)",
        description:
          "Share your real internship, freelance collaboration, or team engineering project when ready — focus on what you built and learned.",
        note: "shipping features with a team",
        caption: "first collaborative sprint",
        imageUrl: null,
        side: "left",
        badgeColor: "#DCF3E6",
      },
      {
        id: "m4",
        type: "Achievement",
        date: "Year / Range (Placeholder)",
        title: "Achievement Milestone — Hackathon or Showcase",
        organization: "Event or Community Name (Placeholder)",
        description:
          "Highlight a memorable community demo, hackathon prototype, open-source contribution, or recognition you earned.",
        note: "48 hours of rapid prototyping",
        caption: "demo day memories",
        imageUrl: null,
        side: "right",
        badgeColor: "#DFF0FC",
      },
      {
        id: "m5",
        type: "Now",
        date: "Present",
        title: "Next Chapter — Ready to Build Together",
        organization: "Open to Frontend & Creative Dev Roles",
        description:
          "Currently sharpening interactive storytelling, performance-minded React apps, and welcoming opportunities to collaborate.",
        note: "let's write the next stop!",
        caption: "right here, right now",
        imageUrl: null,
        side: "left",
        badgeColor: "#FF8066",
      },
    ],
  },

  // Skills / Interactive Sticker Toolbox Section
  skills: {
    eyebrow: "Page 04 • Toolbox",
    title: "Drag, rearrange & play with my stack",
    subtitle:
      "Every sticker is draggable (and touch-friendly!). Filter by category or hit Shuffle to toss the sticker sheet.",
    categories: [
      { id: "all", label: "All Stickers", color: "#FFE5D9" },
      { id: "frontend", label: "Frontend", color: "#FF8066" },
      { id: "backend", label: "Backend", color: "#DCF3E6" },
      { id: "languages", label: "Languages", color: "#FCE7B2" },
      { id: "tools", label: "Tools", color: "#DFF0FC" },
      { id: "design", label: "Design", color: "#ECE6FA" },
    ],
    // Replace or add your own skills easily; positions are calculated cleanly on mount & shuffle
    items: [
      { id: "react", name: "React.js", category: "frontend", badge: "⚛" },
      { id: "gsap", name: "GSAP & ScrollTrigger", category: "frontend", badge: "✦" },
      { id: "lenis", name: "Lenis Smooth Scroll", category: "frontend", badge: "〰" },
      { id: "html5", name: "Semantic HTML5", category: "frontend", badge: "</>" },
      { id: "css3", name: "Modern CSS3 & Grid", category: "frontend", badge: "#" },
      { id: "svg", name: "SVG Animation", category: "frontend", badge: "✎" },
      { id: "js", name: "JavaScript (ES6+)", category: "languages", badge: "JS" },
      { id: "ts", name: "TypeScript (Learning)", category: "languages", badge: "TS" },
      { id: "python", name: "Python (Placeholder)", category: "languages", badge: "Py" },
      { id: "sql", name: "SQL Basics (Placeholder)", category: "languages", badge: "DB" },
      { id: "node", name: "Node.js (Placeholder)", category: "backend", badge: "⬢" },
      { id: "rest", name: "REST APIs", category: "backend", badge: "⇄" },
      { id: "vite", name: "Vite", category: "tools", badge: "⚡" },
      { id: "git", name: "Git & GitHub", category: "tools", badge: "⌥" },
      { id: "devtools", name: "Browser DevTools", category: "tools", badge: "⚙" },
      { id: "figma", name: "Figma & Wireframing", category: "design", badge: "❖" },
      { id: "a11y", name: "Accessibility (WCAG)", category: "design", badge: "★" },
      { id: "responsive", name: "Responsive Systems", category: "design", badge: "▢" },
    ],
  },

  // Achievements & Milestones Section
  achievements: {
    eyebrow: "Page 05 • Keepsakes",
    title: "Certificates, milestones & highlights",
    subtitle:
      "Placeholder statistics and sample certificate cards — swap in your real numbers, issuer logos, and verified credential links.",
    stats: [
      { id: "stat-1", value: 8, suffix: "+", label: "Sample Projects Built (Placeholder)" },
      { id: "stat-2", value: 4, suffix: "+", label: "Certificates Earned (Placeholder)" },
      { id: "stat-3", value: 18, suffix: "", label: "Tools & Skills Explored" },
      { id: "stat-4", value: 100, suffix: "%", label: "Commitment to Craft" },
    ],
    certificates: [
      {
        id: "cert-1",
        title: "Frontend Development Certificate (Placeholder)",
        issuer: "Issuing Organization Name",
        issuerCode: "ORG",
        date: "Month Year",
        summary:
          "Replace with your real certificate title, issuer, completion date, and optional credential link.",
        credentialUrl: "",
        imageUrl: null,
        sealColor: "#FF8066",
      },
      {
        id: "cert-2",
        title: "UI/UX & Responsive Web Design (Placeholder)",
        issuer: "Design Institute / Platform",
        issuerCode: "UX",
        date: "Month Year",
        summary:
          "Add details about layout systems, accessibility practices, or capstone design projects.",
        credentialUrl: "",
        imageUrl: null,
        sealColor: "#FCE7B2",
      },
      {
        id: "cert-3",
        title: "JavaScript Algorithms & Data Structures (Placeholder)",
        issuer: "Course Provider Name",
        issuerCode: "JS",
        date: "Month Year",
        summary:
          "Showcase coding challenges, problem-solving milestones, or technical certifications you earned.",
        credentialUrl: "",
        imageUrl: null,
        sealColor: "#DCF3E6",
      },
      {
        id: "cert-4",
        title: "Hackathon Finalist / Award (Placeholder)",
        issuer: "Community Event / Organizer",
        issuerCode: "★",
        date: "Month Year",
        summary:
          "Highlight a team award, scholarship, dean's recognition, or community spotlight here.",
        credentialUrl: "",
        imageUrl: null,
        sealColor: "#DFF0FC",
      },
    ],
  },

  // Contact Section
  contact: {
    badge: "Contact",
    title: "Let's be friends!",
    description:
      "I'm always open to exciting opportunities, meaningful collaborations, and conversations about technology. Have something in mind? Let's connect and build something amazing together!",
    email: "ksravanthi620@gmail.com",
    ctaLabel: "Send an email",
    githubUrl: "https://github.com/sravanthi-1057",
    linkedinUrl:
      "https://www.linkedin.com/in/kalavakunta-tiru-naga-sai-lakshmi-sravanthi-a18264416/",
    copyright: "© 2027 Sravanthi Kalavakunta",
  },
};
