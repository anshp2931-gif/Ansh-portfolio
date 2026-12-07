import { motion } from "framer-motion";
import { memo } from "react";
import { Helmet } from "react-helmet-async";
import { seoConfig } from "../config/seoConfig";


/* ── Skill data organised by category ─────────────────────── */
const categories = [
    {
        title: "Frontend",
        skills: [
            { name: "React.js",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",           level: 90 },
            { name: "JavaScript",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",  level: 85 },
            { name: "TypeScript",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",  level: 70 },
            { name: "Tailwind CSS",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",level: 88 },
            { name: "HTML5",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",            level: 95 },
            { name: "CSS3",          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",              level: 90 },
        ],
    },
    {
        title: "Backend",
        skills: [
            { name: "Node.js",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",             level: 80 },
            { name: "Express",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",           level: 78 },
            { name: "MongoDB",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",           level: 75 },
            { name: "C",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",                       level: 72 },
            { name: "C++",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",       level: 70 },
        ],
    },
    {
        title: "Tools & Design",
        skills: [
            { name: "Git",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
            { name: "GitHub",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
            { name: "Figma",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
            { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
            { name: "Vercel",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
            { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
        ],
    },
];

/* Marquee strip data */
const allSkills = [
    { name: "React",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "MongoDB",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Tailwind",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Figma",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Git",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "C++",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
    { name: "HTML5",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "Postman",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
    { name: "Vercel",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
    { name: "Netlify",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
];



/* ── Single skill row ─────────────────────────────────────── */
const SkillRow = memo(({ skill, delay }) => (
    <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
        className="flex items-center gap-3 group"
    >
        <div className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg bg-neutral-100 border border-neutral-200">
            <img
                src={skill.icon}
                alt={skill.name}
                width="20"
                height="20"
                loading="lazy"
                className="w-5 h-5 object-contain transition-transform duration-300 group-hover:scale-110"
            />
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex items-center">
                <span className="text-sm font-semibold text-neutral-700 group-hover:text-[#141414] transition-colors">{skill.name}</span>
            </div>
        </div>
    </motion.div>
));
SkillRow.displayName = 'SkillRow';

/* ── Category card ────────────────────────────────────────── */
const CategoryCard = memo(({ cat, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="relative rounded-2xl overflow-hidden group bg-white border border-neutral-200 hover:border-neutral-400 transition-all duration-300 shadow-sm hover:shadow-md"
    >
        <div className="h-1 w-full bg-gradient-to-r from-[#141414] via-neutral-400 to-neutral-200" />

        <div className="p-6 md:p-7 space-y-5 relative z-10">
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-6 rounded-full bg-[#141414]" />
                <h3 className="text-lg font-display font-bold tracking-wide text-[#141414]">
                    {cat.title}
                </h3>
                <span className="ml-auto text-xs text-neutral-500 font-mono">{cat.skills.length} skills</span>
            </div>

            {/* Skills */}
            <div className="space-y-3.5">
                {cat.skills.map((skill, i) => (
                    <SkillRow key={skill.name} skill={skill} delay={i * 0.06} />
                ))}
            </div>
        </div>
    </motion.div>
));
CategoryCard.displayName = 'CategoryCard';

/* ── Marquee strip ────────────────────────────────────────── */
const MarqueeStrip = memo(() => (
    <div className="relative flex overflow-hidden w-full py-3" style={{
        maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
    }}>
        <div className="flex whitespace-nowrap gap-8 items-center" style={{ animation: 'marquee-left 28s linear infinite' }}>
            {[...allSkills, ...allSkills, ...allSkills].map((s, i) => (
                <div key={i} className="flex items-center gap-2.5 shrink-0 opacity-60 hover:opacity-100 transition-opacity duration-300">
                    <img src={s.icon} alt={s.name} width="20" height="20" loading="lazy" className="w-5 h-5 object-contain" />
                    <span className="text-sm font-semibold text-neutral-600 font-mono tracking-widest uppercase">{s.name}</span>
                </div>
            ))}
        </div>
    </div>
));
MarqueeStrip.displayName = 'MarqueeStrip';

/* ── Skills section ───────────────────────────────────────── */
const Skills = () => (
    <section id="skills" className="py-24 relative overflow-hidden bg-white text-[#141414] border-t border-neutral-200">
        <Helmet>
            <title>{seoConfig.skills.title}</title>
            <meta name="description" content={seoConfig.skills.description} />
        </Helmet>

        <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10">

            {/* Section header */}
            <div className="text-center mb-14">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center gap-4 mb-5"
                >
                    <span className="w-12 h-px bg-neutral-300" />
                    <span className="px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest bg-neutral-100 text-[#141414] border border-neutral-200">
                        Tech Stack
                    </span>
                    <span className="w-12 h-px bg-neutral-300" />
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-display uppercase tracking-tight text-[#141414] mb-4"
                >
                    Skills &amp; <span className="text-neutral-500">Expertise</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-neutral-600 text-base md:text-lg max-w-xl mx-auto"
                >
                    Technologies I use to build fast, scalable, and delightful products.
                </motion.p>
            </div>

            {/* Category cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
                {categories.map((cat, i) => (
                    <CategoryCard key={cat.title} cat={cat} index={i} />
                ))}
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-neutral-200 mb-10" />

            {/* Marquee strip */}
            <MarqueeStrip />
        </div>
    </section>
);

export default Skills;