import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { ArrowUpRight } from 'lucide-react';
import codinggitaImg from '../assets/codinggita.jpg';
import groupImg from '../assets/group.jpg';
import thirdpriceImg from '../assets/thirdprice.jpg';
import k4Img from '../assets/k4.jpg';
import gu1Img from '../assets/Gu1.jpeg';
import gu2Img from '../assets/Gu2.jpeg';
import './OrvanteHome.css';

const navLinks = [
    { label: 'Home',         id: 'home',         path: '/home' },
    { label: 'About',        id: 'about',        path: '/about' },
    { label: 'Projects',     id: 'projects',     path: '/projects' },
    { label: 'Certificates', id: 'certificates', path: '/certificates' },
    { label: 'Contact',      id: 'contact',      path: '/contact' },
];

const techMarks = [
    { name: 'React',   glyph: '01' },
    { name: 'Node',    glyph: '02' },
    { name: 'Mongo',   glyph: '03' },
    { name: 'Express', glyph: '04' },
    { name: 'Tailw.',  glyph: '05' },
    { name: 'AI',      glyph: '06' },
];

const statementLines = [
    'I build digital experiences where',
    'thoughtful engineering meets purposeful',
    'design. Every product is crafted with',
    'clean architecture, performance, and',
    'scalability at its core — turning ideas',
    'into reliable solutions that make a lasting impact.',
];

const avatarShots = [
    '/ansh.png',
    '/photo.jpg',
    codinggitaImg,
    groupImg,
    thirdpriceImg,
    k4Img,
    gu1Img,
    gu2Img,
];

const studioFeedPhotos = ['/feed-1.jpg', '/feed-2.jpg', '/feed-3.jpg'];
const hacksprintPhotos = ['/hacksprint-award.jpg', codinggitaImg, thirdpriceImg, groupImg];

const OrvanteHome = () => {
    const lenis = useLenis();
    const navigate = useNavigate();
    const location = useLocation();
    const heroPhotoRef = useRef(null);
    const statementSecRef = useRef(null);
    const trustPanelRef = useRef(null);
    const navRef = useRef(null);
    const btnRefs = useRef([]);
    const wordRefs = useRef([]);

    const [activeIdx, setActiveIdx] = useState(0);
    const [hoverIdx, setHoverIdx] = useState(null);
    const [sliderStyle, setSliderStyle] = useState({ left: 4, width: 72 });
    const [trustVisible, setTrustVisible] = useState(false);
    const [feedIdx, setFeedIdx] = useState(0);
    const [feedPaused, setFeedPaused] = useState(false);
    const [hackIdx, setHackIdx] = useState(0);
    const [hackPaused, setHackPaused] = useState(false);
    const [now, setNow] = useState(() => new Date());

    // Count-up numbers
    const [projectsCount, setProjectsCount] = useState(0);
    const [hackCount, setHackCount] = useState(0);
    const [reposCount, setReposCount] = useState(0);
    const [awardsCount, setAwardsCount] = useState(0);

    const scrollTo = (id, routePath) => {
        if (routePath && location.pathname.toLowerCase() !== routePath.toLowerCase()) {
            navigate(routePath);
        }
        if (id === 'home') {
            if (lenis) lenis.scrollTo(0, { duration: 1.0 });
            else window.scrollTo({ top: 0, behavior: 'auto' });
            return;
        }
        const el = document.getElementById(id);
        if (el) {
            if (lenis) lenis.scrollTo(el, { offset: -60, duration: 1.0 });
            else el.scrollIntoView({ behavior: 'auto' });
        }
    };

    useEffect(() => {
        const clean = location.pathname.toLowerCase();
        const matchIdx = navLinks.findIndex((item) => item.path === clean);
        if (matchIdx !== -1) {
            setActiveIdx(matchIdx);
        } else if (clean === '/') {
            setActiveIdx(0);
        }
    }, [location.pathname]);

    // Auto-swap Studio Feed photos every 2.8s (pause on hover)
    useEffect(() => {
        if (feedPaused) return;
        const timer = setInterval(() => {
            setFeedIdx((prev) => (prev + 1) % studioFeedPhotos.length);
        }, 2800);
        return () => clearInterval(timer);
    }, [feedPaused]);

    // Auto-swap HackSprint photos every 3.0s (pause on hover)
    useEffect(() => {
        if (hackPaused) return;
        const timer = setInterval(() => {
            setHackIdx((prev) => (prev + 1) % hacksprintPhotos.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [hackPaused]);

    // Live clock for Gandhinagar / IN date & time
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Update sliding black pill on nav (also on resize)
    useEffect(() => {
        const updateSlider = () => {
            const idx = hoverIdx !== null ? hoverIdx : activeIdx;
            const btn = btnRefs.current[idx];
            if (btn) {
                setSliderStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
            }
        };
        updateSlider();
        window.addEventListener('resize', updateSlider);
        return () => window.removeEventListener('resize', updateSlider);
    }, [activeIdx, hoverIdx]);

    // Hero counters (1.4s)
    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setProjectsCount(6);
            setHackCount(3);
            return;
        }
        let start = null;
        let raf;
        const step = (ts) => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / 1400, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            setProjectsCount(Math.round(ease * 6));
            setHackCount(Math.round(ease * 3));
            if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, []);

    // Scroll parallax (0.12x) + Statement word fill (rAF-throttled, zero React re-renders)
    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const applyWordFill = (progress) => {
            const words = wordRefs.current;
            const total = words.length || 1;
            const edge = 3 / total;
            for (let i = 0; i < total; i++) {
                const span = words[i];
                if (!span) continue;
                const wordThreshold = i / total;
                const fill = Math.max(0, Math.min(1, (progress - wordThreshold + edge) / edge));
                const channel = Math.round(111 + (244 - 111) * fill);
                span.style.color = `rgb(${channel}, ${channel}, ${channel})`;
            }
        };

        if (reduced) {
            applyWordFill(1);
            return;
        }

        let rafId = 0;
        const update = () => {
            rafId = 0;
            const y = window.scrollY;
            if (heroPhotoRef.current && window.innerWidth > 760 && y < 1100) {
                heroPhotoRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
            }
            if (statementSecRef.current) {
                const rect = statementSecRef.current.getBoundingClientRect();
                const vh = window.innerHeight;
                if (rect.top < vh * 1.1 && rect.bottom > -100) {
                    const raw = (vh * 0.78 - rect.top) / (rect.height * 0.65);
                    applyWordFill(Math.max(0, Math.min(1, raw)));
                }
            }
        };

        const onScroll = () => {
            if (!rafId) rafId = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    // Trust panel IntersectionObserver (counters + avatars)
    useEffect(() => {
        const el = trustPanelRef.current;
        if (!el) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setTrustVisible(true);
            setReposCount(15);
            setAwardsCount(3);
            return;
        }
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTrustVisible(true);
                    let start = null;
                    const step = (ts) => {
                        if (!start) start = ts;
                        const p = Math.min((ts - start) / 1400, 1);
                        const ease = 1 - Math.pow(1 - p, 3);
                        setReposCount(Math.round(ease * 15));
                        setAwardsCount(Math.round(ease * 3));
                        if (p < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                    obs.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    const allWords = statementLines.join(' ').split(' ');
    const totalWords = allWords.length;

    return (
        <div id="home" className="orv-root">
            {/* ── SECTION 1: HERO ── */}
            <section className="orv-hero">
                <div className="orv-hero-inner">
                    {/* Mobile top bar wrapper (desktop ignores via position:absolute) */}
                    <div className="orv-mobile-topbar">
                        <nav
                            ref={navRef}
                            aria-label="Primary Navigation"
                            className="orv-nav"
                            onMouseLeave={() => setHoverIdx(null)}
                        >
                            <div
                                className="orv-nav-slider"
                                style={{ left: `${sliderStyle.left}px`, width: `${sliderStyle.width}px` }}
                            />
                            {navLinks.map((item, idx) => {
                                const isActive = (hoverIdx !== null ? hoverIdx : activeIdx) === idx;
                                return (
                                    <button
                                        key={item.id}
                                        ref={(el) => (btnRefs.current[idx] = el)}
                                        type="button"
                                        onMouseEnter={() => setHoverIdx(idx)}
                                        onClick={() => {
                                            setActiveIdx(idx);
                                            scrollTo(item.id, item.path);
                                        }}
                                        className={`orv-nav-btn ${isActive ? 'is-active' : ''}`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </nav>

                        <button
                            type="button"
                            onClick={() => scrollTo('contact', '/contact')}
                            className="orv-contact-btn"
                            aria-label="Contact Ansh Patel"
                        >
                            <span className="orv-contact-btn-text">Contact Us</span>
                            <ArrowUpRight className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Top Right Live Date & Time */}
                    <div className="orv-date">
                        Gandhinagar / IN
                        <span>
                            {now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                            {' · '}
                            {now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="orv-title">
                        <span className="orv-title-line-mask">
                            <span className="orv-title-line">ANSH</span>
                        </span>
                        <span className="orv-title-line-mask">
                            <span className="orv-title-line">PATEL</span>
                        </span>
                    </h1>
                    <div className="orv-year">(’26)</div>

                    {/* About */}
                    <div className="orv-about-tag">
                        <span>●</span>
                        <span>(ABOUT)</span>
                    </div>
                    <p className="orv-about-copy">
                        Full Stack Developer &amp; AI Integrator building fast, scalable web apps that stand out.
                    </p>
                    <a
                        href="https://drive.google.com/file/d/1fCcBY8l-1HdGgE3rEf-8IIy_OfCFEFlR/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="orv-book-btn orv-lift-btn"
                        style={{ textDecoration: 'none' }}
                    >
                        <span>Resume</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
                    </a>

                    {/* Center Hero Photo + Wordmarks */}
                    <div className="orv-hero-photo-stage">
                        <div ref={heroPhotoRef} className="orv-hero-photo-wrap">
                            <img
                                src="/ansh.png"
                                alt="Ansh Patel — Full Stack Developer & AI Integrator"
                                fetchPriority="high"
                                className="orv-hero-photo"
                            />
                        </div>

                        {/* Wordmarks across bottom */}
                        <div className="orv-hero-logos">
                            <span>React</span>
                            <span>·</span>
                            <span>Node.js</span>
                            <span>·</span>
                            <span>MongoDB</span>
                        </div>
                    </div>

                    {/* Right Column Pills + Featured Card */}
                    <div className="orv-growth-pill">
                        <span className="orv-check-disc">✓</span>
                        <span>AI Integrator</span>
                    </div>

                    <div className="orv-avail">
                        <div>We’re available</div>
                        <div>● for hire</div>
                    </div>

                    {/* Stats Frame */}
                    <div className="orv-stats-frame">
                        <div className="orv-stat-dark">
                            <div>
                                <div className="orv-stat-num">{projectsCount}+</div>
                                <div className="orv-stat-label">Live Projects</div>
                            </div>
                            <div className="orv-partner-grid">
                                {techMarks.map((t) => (
                                    <span key={t.name} className="orv-partner-chip">
                                        <span>{t.glyph}</span>
                                        <span>{t.name}</span>
                                    </span>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={() => scrollTo('projects', '/projects')}
                                className="orv-mini-white-btn"
                            >
                                <span>View Projects</span>
                                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
                            </button>
                        </div>

                        <div
                            className="orv-stat-photo-card"
                            onMouseEnter={() => setFeedPaused(true)}
                            onMouseLeave={() => setFeedPaused(false)}
                        >
                            {studioFeedPhotos.map((src, i) => (
                                <img
                                    key={src}
                                    src={src}
                                    alt={`Ansh Patel Studio Feed ${i + 1}`}
                                    className={feedIdx === i ? 'is-active' : ''}
                                    style={{ opacity: feedIdx === i ? 1 : 0 }}
                                />
                            ))}
                            <div className="orv-stat-photo-top">Studio Feed · 0{feedIdx + 1}/03</div>
                            <div className="orv-stat-photo-bottom">
                                <div className="orv-stat-num">3rd</div>
                                <div className="orv-stat-label">
                                    Place at HackSprint &amp; 4+ hackathons built
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Out Now / Featured Project Card */}
                    <div className="orv-outnow-wrap">
                        <div className="orv-outnow-head">
                            <span>Featured / HackSprint</span>
                            <span>[2026]</span>
                        </div>
                        <div
                            role="button"
                            tabIndex={0}
                            onMouseEnter={() => setHackPaused(true)}
                            onMouseLeave={() => setHackPaused(false)}
                            onClick={() => scrollTo('hackathons')}
                            onKeyDown={(e) => e.key === 'Enter' && scrollTo('hackathons')}
                            className="orv-outnow-card"
                        >
                            {hacksprintPhotos.map((src, i) => (
                                <img
                                    key={src}
                                    src={src}
                                    alt={`HackSprint Project ${i + 1}`}
                                    className={`orv-outnow-img ${hackIdx === i ? 'is-active' : ''}`}
                                    style={{ opacity: hackIdx === i ? 1 : 0 }}
                                />
                            ))}
                            <div className="orv-outnow-arrow" aria-hidden="true">
                                <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                            </div>
                            <div className="orv-outnow-progress-track">
                                <div className="orv-outnow-progress-fill" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── BLACK BAR ── */}
            <div className="orv-bar">
                <div className="orv-bar-inner">
                    <div>
                        EST <span style={{ color: '#6f6f6f' }}>2023</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => scrollTo('statement')}
                        className="flex items-center gap-3 cursor-pointer bg-transparent border-none text-white"
                    >
                        <span>SCROLL DOWN</span>
                        <span className="w-7 h-7 rounded-full border border-white/40 inline-flex items-center justify-center text-xs">
                            ↓
                        </span>
                    </button>
                    <div style={{ color: '#6f6f6f' }}>LIVE IN DETAILS</div>
                </div>
            </div>

            {/* ── SECTION 2: STATEMENT ── */}
            <section id="statement" ref={statementSecRef} className="orv-statement-sec">
                <p className="orv-statement">
                    {allWords.map((word, i) => (
                        <span
                            key={`${word}-${i}`}
                            ref={(el) => {
                                wordRefs.current[i] = el;
                            }}
                            className="orv-word"
                            style={{ color: 'rgb(111, 111, 111)' }}
                        >
                            {word}&nbsp;
                        </span>
                    ))}
                </p>

                <p className="orv-subline">
                    Full-stack engineering &amp; AI integration, from concept to deployment.{' '}
                    <span>Built for modern web.</span>
                </p>
            </section>

            {/* ── SECTION 3: TRUST PANEL ── */}
            <section ref={trustPanelRef} className="orv-trust-sec">
                <div className="orv-trust-panel">
                    <div className="orv-trust-left">
                        <h2 className="orv-trust-heading">
                            Trusted by
                            <br />
                            Teams,
                            <br />
                            Hackathons &amp;
                            <br />
                            Builders
                        </h2>
                        <p className="orv-trust-copy">
                            B.Tech CSE student at Swami Narayan University, shipping MERN stack products,
                            AI tools, securing 3rd place at HackSprint &amp; building at hackathons.
                        </p>

                        {/* Frosted glass icon tiles */}
                        <div className="orv-glass-tile orv-glass-tile-1" aria-hidden="true">
                            <span className="text-white text-3xl font-light">*</span>
                        </div>
                        <div className="orv-glass-tile orv-glass-tile-2" aria-hidden="true">
                            <div className="grid grid-cols-2 gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                                <span className="w-2.5 h-2.5 rounded-full bg-white/50" />
                                <span className="w-2.5 h-2.5 rounded-full bg-white/50" />
                                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                            </div>
                        </div>
                    </div>

                    <div className="orv-trust-cards">
                        {/* Avatar Card (#d6d6d6) */}
                        <div className="orv-trust-card orv-avatar-card">
                            <div className="orv-avatar-grid">
                                {avatarShots.map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt={`Ansh Patel highlight ${i + 1}`}
                                        className="orv-avatar-item"
                                        style={{
                                            transform: trustVisible ? 'scale(1)' : 'scale(0.4)',
                                            opacity: trustVisible ? 1 : 0,
                                            transitionDelay: `${i * 55}ms`,
                                        }}
                                    />
                                ))}
                            </div>
                            <div>
                                <div
                                    className="orv-archivo font-semibold leading-none"
                                    style={{ fontSize: 'calc(43 * var(--u))' }}
                                >
                                    {reposCount}+
                                </div>
                                <div className="text-xs font-medium text-neutral-700 mt-1">
                                    Open Source &amp; Web Builds
                                </div>
                            </div>
                        </div>

                        {/* Awards Card (#262626) */}
                        <div className="orv-trust-card orv-awards-card">
                            <img
                                src="/hacksprint-award.jpg"
                                alt="HackSprint 3rd Position Award"
                                className="orv-awards-bg"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/70 pointer-events-none"
                            />
                            <div className="relative z-10">
                                <div
                                    className="orv-archivo font-semibold leading-none"
                                    style={{ fontSize: 'calc(38 * var(--u))' }}
                                >
                                    3rd
                                </div>
                                <div className="text-xs text-neutral-300 mt-1">HackSprint Position</div>
                            </div>

                            {/* SVG Laurel Badge */}
                            <div className="relative z-10 flex flex-col items-center justify-center my-2">
                                <svg width="110" height="72" viewBox="0 0 110 72" fill="none" aria-hidden="true">
                                    <path d="M22 58C10 46 10 22 24 12" stroke="#f4f4f4" strokeWidth="1.5" strokeLinecap="round" />
                                    <path d="M88 58C100 46 100 22 86 12" stroke="#f4f4f4" strokeWidth="1.5" strokeLinecap="round" />
                                    <text x="55" y="34" textAnchor="middle" fill="#f4f4f4" fontSize="8" fontWeight="700" letterSpacing="1">
                                        HACKSPRINT
                                    </text>
                                    <text x="55" y="46" textAnchor="middle" fill="#d4d4d4" fontSize="7" fontWeight="600" letterSpacing="1">
                                        3RD PLACE · 2026
                                    </text>
                                </svg>
                            </div>

                            <p className="relative z-10 text-xs text-neutral-300 leading-relaxed">
                                Secured 3rd place at HackSprint (CodingGita) and participated in Kalix AI, Plant Pal &amp; RapidResQ.
                            </p>
                        </div>

                        {/* Right Portrait Card */}
                        <div className="orv-trust-card orv-portrait-card">
                            <img src="/photo.jpg" alt="Ansh Patel Portrait" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OrvanteHome;
