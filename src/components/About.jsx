import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Code2, Database, Terminal, Heart } from 'lucide-react';
import { seoConfig } from '../config/seoConfig';
import profileImg from '../assets/ansh.png';
import './About.css';

const DUNES_URL =
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261124_025933_fa37857a-0e54-406c-ae1a-9983cf44beaa.png&w=2048&q=85';

const coreIngredients = [
    {
        name: 'REACT.JS',
        detail: 'Built modular SPAs, custom hooks, Framer Motion animations, and high-performance UIs across DineGrid, Steam Data Analytics, and 6+ production-style web apps.',
    },
    {
        name: 'NODE.JS',
        detail: 'Engineered RESTful APIs, Express.js middleware, authentication flows, and real-time Socket.IO / WebRTC backends powering HackSprint and DineGrid.',
    },
    {
        name: 'MONGODB',
        detail: 'Designed scalable NoSQL schemas, Mongoose models, indexing, and aggregation pipelines for full-stack booking and telemetry platforms.',
    },
    {
        name: 'TAILWIND',
        detail: 'Crafted responsive, mobile-first design systems, custom editorial grids, and fluid layouts tuned from 320px phones to 4K displays.',
    },
    {
        name: 'AI INTEGRATION',
        detail: 'Integrated LLM-driven clues, smart automation, and plant-care intelligence in HackSprint, Kalix AI, and Plant Pal.',
    },
    {
        name: 'UI / UX',
        detail: 'Focused on clean typography, visual hierarchy, Figma prototyping, and micro-interactions that leave a strong first impression.',
    },
];

const stats = [
    { label: 'Coding Yrs', value: '1+', Icon: Code2 },
    { label: 'Projects', value: '6+', Icon: Database },
    { label: 'Hackathons', value: '3+', Icon: Terminal },
    { label: 'Focus', value: 'User Exp', Icon: Heart },
];

const currentFocus = [
    'Full-Stack MERN & Scalable Web Architecture',
    'Real-Time Systems & AI Integrations',
    'Data Structures, Algorithms & Problem Solving',
];

const About = () => {
    const portraitRef = useRef(null);
    const [activeSkill, setActiveSkill] = useState(0);

    const handlePortraitMove = (e) => {
        const el = portraitRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    };

    const handlePortraitLeave = () => {
        if (portraitRef.current) {
            portraitRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
        }
    };

    return (
        <section id="about" className="ember-about py-24 px-5 sm:px-8 md:px-12">
            <Helmet>
                <title>{seoConfig.about.title}</title>
                <meta name="description" content={seoConfig.about.description} />
            </Helmet>

            {/* Warm Autumn Dunes Backdrop */}
            <img src={DUNES_URL} alt="" aria-hidden="true" className="ember-dunes-bg" />

            <div className="relative z-10 max-w-6xl mx-auto">
                {/* Top Editorial Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
                >
                    <div>
                        <span className="inline-block text-xs tracking-[0.2em] uppercase text-neutral-500 mb-3 font-mono">
                            ● B.Tech Computer Engineering (2025–2029)
                        </span>
                        <h2
                            className="ember-headline"
                            style={{ fontSize: 'clamp(42px, 6.2vw, 86px)' }}
                        >
                            About me
                        </h2>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
                        Swami Narayan University · Gandhinagar, Gujarat — hands-on full-stack &amp; AI
                        product engineering through CodingGita and national hackathons.
                    </p>
                </motion.div>

                {/* Main Two-Column Interactive Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Left Column: 3D Tilt Portrait + 4 Interactive Stat Cards */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div
                            ref={portraitRef}
                            onMouseMove={handlePortraitMove}
                            onMouseLeave={handlePortraitLeave}
                            className="ember-portrait-wrap"
                        >
                            <img src={profileImg} alt="Ansh Patel — Full Stack Developer" loading="lazy" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {stats.map(({ label, value, Icon }) => (
                                <div key={label} className="ember-card p-5 flex flex-col items-center text-center">
                                    <div className="p-2.5 rounded-xl bg-neutral-100 text-[#141414] mb-3 border border-neutral-200">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="text-2xl sm:text-3xl font-semibold text-[#141414] leading-none">
                                        {value}
                                    </div>
                                    <div className="mt-1.5 text-[11px] tracking-[0.14em] uppercase text-neutral-500 font-mono">
                                        {label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: About Me + Current Focus + Core Stack Blends */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        {/* About Me Card */}
                        <div className="ember-card p-6 sm:p-8">
                            <h3 className="text-2xl sm:text-3xl font-semibold text-[#141414] mb-4">
                                About Me
                            </h3>
                            <p className="text-sm sm:text-base leading-relaxed text-neutral-700 font-sans">
                                B.Tech Computer Engineering (2025–2029) undergraduate at Swami Narayan
                                University specializing in Full-Stack Web Development (MERN), AI
                                integrations, and modern web architecture. Proven track record of shipping
                                production-style applications, securing 3rd place at CodingGita HackSprint,
                                and building real-time systems with clean code, performance, and
                                user-centric design.
                            </p>
                        </div>

                        {/* Current Focus Card */}
                        <div className="ember-card p-6 sm:p-8">
                            <div className="text-xs font-mono tracking-[0.18em] uppercase text-neutral-500 font-semibold mb-4">
                                Current Focus
                            </div>
                            <ul className="space-y-3 font-sans">
                                {currentFocus.map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#141414]">
                                        <span className="w-2 h-2 rounded-full bg-[#141414] shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Core Stack Blends Card (richer details) */}
                        <div className="ember-card p-6 sm:p-8">
                            <div className="flex items-center justify-between gap-4 mb-4">
                                <h3 className="text-lg sm:text-xl font-semibold text-[#141414] tracking-wide uppercase">
                                    Core Stack Blends
                                </h3>
                                <span className="text-xs font-mono tracking-[0.14em] uppercase text-neutral-500">
                                    Hover or click
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                {coreIngredients.map((item, idx) => (
                                    <button
                                        key={item.name}
                                        type="button"
                                        onMouseEnter={() => setActiveSkill(idx)}
                                        onClick={() => setActiveSkill(idx)}
                                        className={`ember-pill ${activeSkill === idx ? 'is-active' : ''}`}
                                    >
                                        {item.name}
                                    </button>
                                ))}
                            </div>
                            <div className="mt-4 p-4 rounded-xl bg-neutral-100 border border-neutral-200 font-sans text-sm text-neutral-700 leading-relaxed">
                                <strong className="text-[#141414]">
                                    {coreIngredients[activeSkill].name} —
                                </strong>{' '}
                                {coreIngredients[activeSkill].detail}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
