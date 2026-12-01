import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { ArrowRight, Send, Code2, Award, Star, Activity } from 'lucide-react';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiTailwindcss, SiJavascript } from 'react-icons/si';

const rightRailIcons = [
    { name: 'React',        Icon: SiReact,       color: '#61DAFB' },
    { name: 'Node.js',      Icon: SiNodedotjs,   color: '#5FA04E' },
    { name: 'MongoDB',      Icon: SiMongodb,     color: '#47A248' },
    { name: 'Express',      Icon: SiExpress,     color: '#E2E8F0' },
    { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8' },
    { name: 'JavaScript',   Icon: SiJavascript,  color: '#F7DF1E' },
];

const bottomTechStack = [
    { name: 'React',        Icon: SiReact,       color: '#61DAFB' },
    { name: 'Node.js',      Icon: SiNodedotjs,   color: '#5FA04E' },
    { name: 'MongoDB',      Icon: SiMongodb,     color: '#47A248' },
    { name: 'Tailwind CSS', Icon: SiExpress,     color: '#CBD5E1' },
    { name: 'JavaScript',   Icon: SiJavascript,  color: '#F7DF1E' },
];

const Hero = () => {
    const lenis = useLenis();

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.0 });
            else el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#090a0f] pt-20"
        >
            {/* Background Artwork (Right-aligned smoky orange eclipse + hoodie developer) */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-right sm:bg-[position:72%_center] bg-no-repeat pointer-events-none"
                style={{ backgroundImage: "url('/hero-bg.jpg')" }}
            />
            {/* Smooth left dark fade */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#090a0f] via-[#090a0f]/80 sm:via-[#090a0f]/55 to-transparent pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-[#090a0f]/30 pointer-events-none"
            />

            {/* Subtle left decorative edge blobs + bottom-left orange glow arc matching reference */}
            <div
                aria-hidden="true"
                className="hidden md:block absolute left-0 top-1/4 w-16 h-48 rounded-r-full bg-white/[0.03] border-r border-white/10 pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="hidden md:block absolute left-0 top-[48%] w-12 h-36 rounded-r-full bg-white/[0.025] border-r border-white/10 pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="absolute -left-24 bottom-8 w-64 h-64 rounded-full border border-orange-500/35 shadow-[0_0_60px_rgba(249,115,22,0.18)] pointer-events-none"
            />

            {/* Right Edge Vertical Floating Tech Stack Rail */}
            <div className="hidden lg:flex flex-col items-center gap-5 absolute right-0 top-1/2 -translate-y-1/2 z-20 px-4 py-6 bg-[#0d0f16]/75 backdrop-blur-md border-l border-white/10">
                {rightRailIcons.map(({ name, Icon, color }) => (
                    <div key={name} title={name} className="hover:scale-125 transition-transform">
                        <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                ))}
            </div>

            {/* Main Left Content */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 my-auto py-8">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="max-w-xl"
                >
                    {/* Status Pill */}
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 backdrop-blur-md mb-6">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                        <span className="text-xs font-medium text-slate-200">Available for opportunities</span>
                        <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    </div>

                    {/* Hero Name: ANSH (bold italic) + Patel (orange script) */}
                    <h1 className="flex flex-wrap items-baseline leading-none mb-4">
                        <span className="font-display font-black italic uppercase tracking-tight text-white text-5xl sm:text-7xl lg:text-[5.25rem]">
                            ANSH
                        </span>
                        <span
                            className="text-orange-500 text-6xl sm:text-8xl lg:text-[6.25rem] -ml-1 sm:-ml-2 -rotate-2"
                            style={{ fontFamily: "'Satisfy', cursive", lineHeight: 0.85 }}
                        >
                            Patel
                        </span>
                    </h1>

                    {/* Role Subtitle + Thin Line */}
                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-xs sm:text-sm font-medium tracking-[0.32em] uppercase text-slate-300 whitespace-nowrap">
                            Full Stack Developer
                        </span>
                        <span className="h-px flex-1 max-w-[200px] bg-gradient-to-r from-white/50 to-transparent" />
                    </div>

                    {/* Tagline */}
                    <p className="text-2xl sm:text-[1.9rem] font-bold text-white mb-3">
                        Code. Build. <span className="italic font-normal text-orange-400">Innovate.</span>
                    </p>

                    {/* Bio */}
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md mb-8">
                        I'm a passionate developer who loves turning ideas into innovative digital experiences.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-4 mb-10">
                        <Link
                            to="/projects"
                            onClick={() => scrollToSection('projects')}
                            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#f97316] hover:bg-orange-400 text-black font-semibold text-sm shadow-[0_0_28px_rgba(249,115,22,0.45)] hover:scale-105 transition-all"
                        >
                            <span>View My Projects</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            to="/contact"
                            onClick={() => scrollToSection('contact')}
                            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.04] border border-white/25 hover:border-orange-500/60 hover:bg-white/10 text-white font-medium text-sm transition-all"
                        >
                            <span>Let's Connect</span>
                            <Send className="w-4 h-4 text-slate-300" />
                        </Link>
                    </div>

                    {/* Stats Row matching reference */}
                    <div className="flex flex-wrap items-center gap-7 sm:gap-10">
                        <div className="flex items-center gap-3">
                            <Code2 className="w-6 h-6 text-orange-500 shrink-0" />
                            <div>
                                <div className="text-lg sm:text-xl font-bold text-white leading-tight">5+</div>
                                <div className="text-xs text-slate-400">Projects Completed</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Award className="w-6 h-6 text-orange-500 shrink-0" />
                            <div>
                                <div className="text-lg sm:text-xl font-bold text-white leading-tight">1+</div>
                                <div className="text-xs text-slate-400">Certificates</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Star className="w-6 h-6 text-orange-500 shrink-0" />
                            <div>
                                <div className="text-lg sm:text-xl font-bold text-white leading-tight">100%</div>
                                <div className="text-xs text-slate-400">Dedication</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Bottom-right Scroll Down Indicator */}
            <button
                onClick={() => scrollToSection('about')}
                aria-label="Scroll Down"
                className="hidden sm:flex flex-col items-center gap-2 absolute right-14 bottom-16 z-20 text-slate-300 hover:text-orange-400 transition-colors cursor-pointer"
            >
                <span className="text-[11px] font-medium tracking-wide">Scroll Down</span>
                <div className="w-8 h-8 rounded-full border border-white/25 bg-black/40 flex items-center justify-center">
                    <div className="w-3 h-5 rounded-full border border-white/60 flex items-start justify-center p-0.5">
                        <motion.div
                            animate={{ y: [0, 6, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                            className="w-1 h-1.5 rounded-full bg-orange-400"
                        />
                    </div>
                </div>
            </button>

            {/* Bottom Tech Stack Strip matching reference */}
            <div className="relative z-10 w-full border-t border-white/10 bg-[#0b0c10]/90 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-3.5 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm font-medium text-slate-400">
                        Tech Stack :
                    </span>
                    <div className="flex flex-wrap items-center gap-5 sm:gap-8 divide-x divide-white/10">
                        {bottomTechStack.map(({ name, Icon, color }) => (
                            <div key={name} className="flex items-center gap-2 pl-5 first:pl-0 text-xs sm:text-sm font-medium text-slate-300">
                                <Icon className="w-4 h-4" style={{ color }} />
                                <span>{name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
