import { useState, useEffect, useRef, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Youtube } from "lucide-react";
import { seoConfig } from "../config/seoConfig";
import rareplanetImg from "../assets/Rareplanet.jpeg";
import flightBookingImg from "../assets/figma-flight-booking.jpg";
import figmaDesign2Img from "../assets/figma-design-2.jpg";
import figmaDesign3Img from "../assets/figma-design-3.jpg";
import "./Projects.css";

const WILD_VIDEO_URL =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4";
const WILD_POSTER_URL =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/726b168c-da47-4682-a255-cc3e02f89bae.jpg";

const SVG_STROKES = [
  { d: "M-80,920 C260,790 420,640 760,520 C1120,390 1320,210 1580,40", w: 1.8, o: 0.62 },
  { d: "M-60,840 C220,700 480,620 820,450 C1140,290 1280,170 1540,-30", w: 2.6, o: 0.78 },
  { d: "M-120,760 C180,620 420,560 720,390 C1020,220 1220,120 1500,-60", w: 1.3, o: 0.58 },
  { d: "M40,980 C340,860 560,690 900,560 C1220,440 1380,260 1620,110", w: 3.4, o: 0.72 },
  { d: "M120,1020 C420,890 680,730 980,610 C1280,490 1440,340 1640,180", w: 2.1, o: 0.65 },
  { d: "M-100,660 C210,540 440,460 760,310 C1040,180 1260,70 1520,-90", w: 1.5, o: 0.55 },
  { d: "M240,1040 C520,910 780,770 1080,650 C1340,540 1490,410 1660,260", w: 3.9, o: 0.85 },
  { d: "M-40,560 C240,450 510,360 820,210 C1090,80 1310,-20 1550,-140", w: 1.9, o: 0.68 },
  { d: "M380,1060 C660,920 890,810 1160,680 C1400,560 1530,450 1680,320", w: 1.4, o: 0.6 },
  { d: "M-140,450 C190,340 430,270 740,130 C990,20 1210,-70 1460,-180", w: 2.9, o: 0.74 },
  { d: "M520,1080 C780,950 980,840 1240,720 C1450,620 1580,500 1720,390", w: 2.4, o: 0.7 },
  { d: "M-90,320 C210,230 460,160 760,40 C1020,-60 1220,-130 1440,-210", w: 1.2, o: 0.56 },
  { d: "M660,1100 C900,980 1080,870 1320,760 C1500,680 1620,580 1740,470", w: 3.1, o: 0.8 },
  { d: "M10,960 C290,820 530,660 860,510 C1180,360 1360,200 1600,40", w: 1.7, o: 0.64 },
];

const allProjects = [
  // Full Stack Apps (2)
  {
    title: "DineGrid",
    subtitle: "Restaurant & Dining Platform",
    category: "Full Stack Apps",
    year: "2026",
    description:
      "A comprehensive full-stack restaurant reservation & dining management ecosystem with dynamic table booking, interactive menu workflows, and responsive real-time controls.",
    tags: ["React JS", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    liveUrl: "https://dine-grid-ansh.vercel.app/",
    githubUrl: "https://github.com/anshp2931-gif/dineGrid",
    ytURL: "https://youtu.be/496P1hxNG1Q?si=hW7gAPgwcmIGATuT",
  },
  {
    title: "Steam Data Analytics",
    subtitle: "Gaming Telemetry Explorer",
    category: "Full Stack Apps",
    year: "2026",
    description:
      "A full-stack Steam analytics platform and gaming data explorer featuring rich telemetry visualizations, price tracking, concurrent player metrics, and catalog insights.",
    tags: ["React JS", "Full Stack", "Node.js", "Data Visualization", "REST API"],
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    liveUrl: "https://a-steam-data-patel-ansh.vercel.app/",
    githubUrl: "https://github.com/anshp2931-gif/a_steam_data_patel_ansh",
    ytURL: null,
  },

  // Brand Clones (6)
  {
    title: "Adidas Website Clone",
    subtitle: "E-Commerce Landing",
    category: "Brand Clones",
    year: "2025",
    description:
      "A fully responsive e-commerce landing page for Adidas with dynamic product displays and interactive galleries.",
    tags: ["React JS", "Tailwind CSS", "Animations"],
    image:
      "https://res.cloudinary.com/dwj55unqi/image/upload/v1772173191/jan-zinnbauer-CSD5oE6sxQg-unsplash_r9buvj.jpg",
    liveUrl: "https://cg-adidas.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Adidas_website",
    ytURL: "https://youtu.be/v9rHpGji5Sk",
  },
  {
    title: "Sony Clone",
    subtitle: "Electronics Showcase",
    category: "Brand Clones",
    year: "2025",
    description:
      "Electronics showcase inspired by Sony, focused on clean layout and professional typography.",
    tags: ["React JS", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1000&auto=format&fit=crop",
    liveUrl: "https://sonyclone-website.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Sony-clone-website",
    ytURL: "https://youtu.be/Vry4GFfK7-s",
  },
  {
    title: "Rare Planet Clone",
    subtitle: "Botanical Storefront",
    category: "Brand Clones",
    year: "2025",
    description:
      "A stylish platform to explore beautiful greenery online with interactive categorization.",
    tags: ["HTML", "CSS", "UI/UX"],
    image: rareplanetImg,
    liveUrl: "https://rareplanet-website.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/rareplant-clone-website",
    ytURL: "https://youtu.be/ksAjTkGOO7Y?si=UD7m8hU0quiWQ7D6",
  },
  {
    title: "Formour Place",
    subtitle: "Lifestyle Brand",
    category: "Brand Clones",
    year: "2025",
    description:
      "Modern lifestyle brand website featuring a sleek gallery layout and fluid transitions.",
    tags: ["ReactJS", "Tailwind CSS"],
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop",
    liveUrl: "https://formourplace-clone.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Formour-place",
    ytURL: "https://youtu.be/fDuZ21tU7jM",
  },
  {
    title: "Defender Showcase",
    subtitle: "Automobile Showcase",
    category: "Brand Clones",
    year: "2025",
    description:
      "Automobile showcase for the Land Rover Defender with immersive full-screen imagery.",
    tags: ["HTML", "CSS", "Design"],
    image:
      "https://res.cloudinary.com/dwj55unqi/image/upload/v1772173082/gaku-suyama-G1qZiZa2xrE-unsplash_yv6p8f.jpg",
    liveUrl: "https://cg-defender-clone.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Defender_website",
    ytURL: "https://youtu.be/Wr7vTX3SSDk",
  },
  {
    title: "Cars24 Clone",
    subtitle: "Auto Marketplace",
    category: "Brand Clones",
    year: "2025",
    description:
      "Used-car marketplace platform with search filters and dynamic card generation.",
    tags: ["React Js", "Tailwind CSS"],
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop",
    liveUrl: "https://cars24-react.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/car24",
    ytURL: "https://youtu.be/S-zhvbxeXv4",
  },

  // UI/UX Design (3)
  {
    title: "Flight Booking App",
    subtitle: "Mobile UI Kit & Prototype",
    category: "UI/UX Design",
    year: "2025",
    description:
      "A comprehensive flight booking app UI kit featuring search screens, seat selection, boarding passes, and a full prototype flow.",
    tags: ["Figma", "Mobile UI", "Prototype", "Travel"],
    image: flightBookingImg,
    liveUrl:
      "https://www.figma.com/design/DlCdCsLl1ZteAxRUIdAKmR/Flight-Booking-App-UI-Kit---Community--Community-?node-id=2102-2&t=azFKywbXPzGJOX5m-1",
    githubUrl: null,
    ytURL: null,
  },
  {
    title: "UI Design — Screen 1",
    subtitle: "Mobile Interface System",
    category: "UI/UX Design",
    year: "2025",
    description:
      "A custom mobile interface design crafted in Figma, featuring carefully composed layout, consistent component hierarchy, and a polished visual system.",
    tags: ["Figma", "Mobile UI", "Interface"],
    image: figmaDesign2Img,
    liveUrl:
      "https://www.figma.com/design/wODk5OYF7qmvW3zCsY2Fzr/Untitled?node-id=185-4&t=S3dQYNl3mUoFukCZ-1",
    githubUrl: null,
    ytURL: null,
  },
  {
    title: "UI Design — Screen 2",
    subtitle: "Interaction Screen Flow",
    category: "UI/UX Design",
    year: "2025",
    description:
      "A second view from the same Figma project, showcasing an alternate screen layout and interaction design considerations within a cohesive visual language.",
    tags: ["Figma", "UI Design", "Screens"],
    image: figmaDesign3Img,
    liveUrl:
      "https://www.figma.com/design/wODk5OYF7qmvW3zCsY2Fzr/Untitled?node-id=177-61&t=S3dQYNl3mUoFukCZ-1",
    githubUrl: null,
    ytURL: null,
  },
];

const CATEGORIES = [
  { label: "All Projects", count: allProjects.length },
  {
    label: "Full Stack Apps",
    count: allProjects.filter((p) => p.category === "Full Stack Apps").length,
  },
  {
    label: "Brand Clones",
    count: allProjects.filter((p) => p.category === "Brand Clones").length,
  },
  {
    label: "UI/UX Design",
    count: allProjects.filter((p) => p.category === "UI/UX Design").length,
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [hasPlayed, setHasPlayed] = useState(false);

  const heroRef = useRef(null);
  const wordRowRef = useRef(null);
  const pillRef = useRef(null);
  const hairlineRef = useRef(null);
  const paperRef = useRef(null);
  const navRef = useRef(null);
  const footerRef = useRef(null);
  const ruleRef = useRef(null);
  const gridRef = useRef(null);
  const animsRef = useRef([]);

  const filteredProjects =
    activeCategory === "All Projects"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  const runReveal = useCallback((reverseFirst = false) => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const pill = pillRef.current;
    const hairline = hairlineRef.current;
    const paper = paperRef.current;
    const nav = navRef.current;
    const footer = footerRef.current;
    const rule = ruleRef.current;
    const wordRow = wordRowRef.current;
    if (!pill || !hairline || !paper || !nav || !footer || !rule || !wordRow) return;

    animsRef.current.forEach((a) => {
      try {
        a.cancel();
      } catch {}
    });
    animsRef.current = [];

    const isMobile = window.innerWidth <= 720;
    const D = 2100;

    const createSequence = (direction = "normal") => {
      const opts = { duration: D, fill: "both", direction };
      const list = [];

      if (!isMobile) {
        list.push(
          pill.animate(
            [
              { width: "0.012em", clipPath: "inset(50% 0)", offset: 0 },
              { width: "0.012em", clipPath: "inset(0% 0)", offset: 0.14, easing: "cubic-bezier(.5,0,.3,1)" },
              { width: "0.16em", clipPath: "inset(0% 0)", offset: 0.3, easing: "cubic-bezier(.45,0,.3,1)" },
              { width: "1.81em", clipPath: "inset(0% 0)", offset: 0.58, easing: "cubic-bezier(.4,0,.2,1)" },
              { width: "3.62em", clipPath: "inset(0% 0)", offset: 1 },
            ],
            opts
          )
        );
        list.push(
          wordRow.animate(
            [
              { gap: "0.026em", offset: 0 },
              { gap: "0.026em", offset: 0.14 },
              { gap: "0.05em", offset: 0.58 },
              { gap: "0.085em", offset: 1 },
            ],
            opts
          )
        );
      } else {
        const w = Math.max(window.innerWidth - 32, 260);
        const finalH = w / 2.25;
        list.push(
          pill.animate(
            [
              { height: "1.5px", clipPath: "inset(0 50%)", offset: 0 },
              { height: "1.5px", clipPath: "inset(0 0%)", offset: 0.14, easing: "cubic-bezier(.5,0,.3,1)" },
              { height: `${finalH * 0.1}px`, clipPath: "inset(0 0%)", offset: 0.3, easing: "cubic-bezier(.45,0,.3,1)" },
              { height: `${finalH * 0.55}px`, clipPath: "inset(0 0%)", offset: 0.58, easing: "cubic-bezier(.4,0,.2,1)" },
              { height: `${finalH}px`, clipPath: "inset(0 0%)", offset: 1 },
            ],
            opts
          )
        );
        list.push(
          wordRow.animate(
            [
              { gap: "0.03em", offset: 0 },
              { gap: "0.05em", offset: 0.58 },
              { gap: "0.1em", offset: 1 },
            ],
            opts
          )
        );
      }

      list.push(
        hairline.animate(
          [
            { opacity: 1, offset: 0 },
            { opacity: 1, offset: 0.14 },
            { opacity: 0, offset: 0.3 },
            { opacity: 0, offset: 1 },
          ],
          opts
        )
      );
      list.push(
        paper.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.45 },
            { opacity: 1, offset: 0.78 },
            { opacity: 1, offset: 1 },
          ],
          opts
        )
      );
      list.push(
        nav.animate(
          [
            { transform: "translateY(-140%)", opacity: 0, offset: 0 },
            { transform: "translateY(-140%)", opacity: 0, offset: 0.5, easing: "cubic-bezier(.2,.8,.2,1)" },
            { transform: "translateY(0%)", opacity: 1, offset: 0.86 },
            { transform: "translateY(0%)", opacity: 1, offset: 1 },
          ],
          opts
        )
      );
      list.push(
        footer.animate(
          [
            { transform: "translateY(160%)", opacity: 0, offset: 0 },
            { transform: "translateY(160%)", opacity: 0, offset: 0.52, easing: "cubic-bezier(.2,.8,.2,1)" },
            { transform: "translateY(0%)", opacity: 1, offset: 0.9 },
            { transform: "translateY(0%)", opacity: 1, offset: 1 },
          ],
          opts
        )
      );
      list.push(
        rule.animate(
          [
            { transform: "scaleX(0)", offset: 0 },
            { transform: "scaleX(0)", offset: 0.4 },
            { transform: "scaleX(1)", offset: 0.95 },
            { transform: "scaleX(1)", offset: 1 },
          ],
          opts
        )
      );

      animsRef.current = list;
      return list;
    };

    if (reverseFirst) {
      const rev = createSequence("reverse");
      Promise.all(rev.map((a) => a.finished)).then(() => {
        createSequence("normal");
      }).catch(() => {});
    } else {
      createSequence("normal");
    }
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || hasPlayed) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayed) {
          setHasPlayed(true);
          if (document.fonts?.ready) {
            document.fonts.ready.then(() => runReveal(false));
          } else {
            runReveal(false);
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasPlayed, runReveal]);

  useEffect(() => {
    const onResize = () => {
      animsRef.current.forEach((a) => {
        try {
          a.finish();
        } catch {}
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleSelectAndScroll = (category) => {
    setActiveCategory(category);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Helmet>
        <title>{seoConfig.projects.title}</title>
        <meta name="description" content={seoConfig.projects.description} />
      </Helmet>

      <section id="projects" className="w-full">
        {/* 1. Wild-Style Interactive Pill Hero */}
        <div ref={heroRef} className="wild-work-hero">
          <div ref={paperRef} className="wild-paper-layer">
            <svg
              className="wild-paper-svg"
              viewBox="0 0 1440 960"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {SVG_STROKES.map((s, idx) => (
                <path
                  key={idx}
                  d={s.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={s.w}
                  strokeOpacity={s.o}
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </div>

          {/* Top Bar */}
          <div ref={navRef} className="wild-top-nav">
            <div className="wild-nav-links">
              <button type="button" onClick={() => handleSelectAndScroll("All Projects")}>
                All Projects
              </button>
              <button type="button" onClick={() => handleSelectAndScroll("Full Stack Apps")}>
                Full Stack
              </button>
              <button type="button" onClick={() => handleSelectAndScroll("Brand Clones")}>
                Brand Clones
              </button>
              <button type="button" onClick={() => handleSelectAndScroll("UI/UX Design")}>
                UI/UX Design
              </button>
            </div>
            <div className="wild-nav-links wild-nav-social">
              <a
                href="https://github.com/anshp2931-gif"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ansh-patel-542840383/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Center WORK + Expanding Video Pill */}
          <div className="wild-center-stage">
            <div ref={wordRowRef} className="wild-word-row">
              <span className="wild-half">WO</span>
              <div ref={pillRef} className="wild-pill">
                <video
                  className="wild-pill-video"
                  src={WILD_VIDEO_URL}
                  poster={WILD_POSTER_URL}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
                <div ref={hairlineRef} className="wild-pill-hairline" />
              </div>
              <span className="wild-half">RK</span>
            </div>
          </div>

          {/* Editorial Bottom Bar */}
          <div ref={footerRef} className="wild-footer-bar">
            <p className="wild-dropcap-copy">
              Embark on a curated tour through full-stack platforms, precision brand clones, and Figma UI systems crafted with speed and detail.
            </p>
            <div ref={ruleRef} className="wild-rule" />
            <button
              type="button"
              onClick={() => runReveal(true)}
              className="wild-cta-btn"
            >
              Let&apos;s Get Wild
            </button>
          </div>
        </div>

        {/* 2. White & Grey Filterable Projects Grid */}
        <div
          ref={gridRef}
          className="bg-[#f4f4f5] text-[#141414] py-20 px-5 sm:px-8 md:px-12 border-t border-neutral-200"
        >
          <div className="max-w-6xl mx-auto">
            {/* Pill Filter Bar */}
            <div
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14"
              role="tablist"
              aria-label="Project categories"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.label;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.label)}
                    className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#141414] text-white border border-[#141414] shadow-md"
                        : "bg-white text-neutral-700 border border-neutral-300 hover:border-neutral-500 hover:text-[#141414]"
                    }`}
                    style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}
                  >
                    <span className="font-semibold">{cat.label}</span>
                    <span
                      className={`inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-white text-[#141414]"
                          : "bg-neutral-200 text-neutral-700"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Responsive Cards Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.article
                    key={project.title}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                    className="group rounded-2xl overflow-hidden bg-white border border-neutral-200 hover:border-neutral-400 hover:shadow-lg transition-all duration-300 flex flex-col"
                  >
                    {/* Preview Image + Hover Overlay */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/92 backdrop-blur-md text-[#141414] border border-neutral-200" style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}>
                        {project.category}
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-[#141414]/88 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-between">
                        <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed line-clamp-4">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-[#141414] hover:bg-neutral-200 transition-colors"
                            >
                              <span>Live</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/30 text-white hover:bg-white hover:text-[#141414] transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Code</span>
                            </a>
                          )}
                          {project.ytURL && (
                            <a
                              href={project.ytURL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/30 text-white hover:bg-white hover:text-[#141414] transition-colors"
                            >
                              <Youtube className="w-3.5 h-3.5" />
                              <span>Demo</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex flex-col flex-1 justify-between gap-4" style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}>
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#141414] group-hover:text-neutral-600 transition-colors">
                            {project.title}
                          </h3>
                          <span className="text-xs font-medium text-neutral-400">
                            {project.year}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-neutral-500">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 border border-neutral-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Mobile quick links */}
                      <div className="flex flex-wrap gap-3 md:hidden pt-1 border-t border-neutral-200">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-[#141414] underline"
                          >
                            Live ↗
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-neutral-600 underline"
                          >
                            GitHub ↗
                          </a>
                        )}
                        {project.ytURL && (
                          <a
                            href={project.ytURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-neutral-600 underline"
                          >
                            Demo ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
