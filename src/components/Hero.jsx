import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { ArrowRight, Send, Code2, Award, Star, Github, Linkedin, Mail, Youtube, Activity } from 'lucide-react';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiTailwindcss, SiJavascript } from 'react-icons/si';

const techStack = [
    { name: 'React',        Icon: SiReact,       color: '#61DAFB' },
    { name: 'Node.js',      Icon: SiNodedotjs,   color: '#5FA04E' },
    { name: 'MongoDB',      Icon: SiMongodb,     color: '#47A248' },
    { name: 'Express',      Icon: SiExpress,     color: '#E2E8F0' },
    { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8' },
    { name: 'JavaScript',   Icon: SiJavascript,  color: '#F7DF1E' },
];

const LeetcodeIcon = ({ className }) => (
    <svg role="img" aria-label="LeetCode" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <title>LeetCode</title>
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.956-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.381 1.381 0 0 0 1.38 1.382H20.79a1.381 1.381 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
);

const Hero = () => {
    const lenis = useLenis();

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.0 });
            else el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const socials = [
        { Icon: Github,       href: 'https://github.com/anshp2931-gif',                  label: 'GitHub' },
        { Icon: Linkedin,     href: 'https://www.linkedin.com/in/ansh-patel-059b1b399/', label: 'LinkedIn' },
        { Icon: Mail,         href: 'mailto:anshp2931@gmail.com',                        label: 'Email' },
        { Icon: LeetcodeIcon, href: 'https://leetcode.com/u/oQmSnXIgw9/',                label: 'LeetCode' },
        { Icon: Youtube,      href: 'https://youtube.com/@anshpatel_q4q',                label: 'YouTube' },
    ];

    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#090a0f] pt-24"
        >
            {/* Background Artwork (Right-aligned smoky orange eclipse + hoodie developer) */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-right sm:bg-[position:75%_center] bg-no-repeat pointer-events-none"
                style={{ backgroundImage: "url('/hero-bg.jpg')" }}
            />
            {/* Smooth dark gradient fade on left for crisp readability */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#090a0f] via-[#090a0f]/85 sm:via-[#090a0f]/60 to-transparent pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-[#090a0f]/40 pointer-events-none"
            />

            {/* Right Edge Vertical Tech Icons */}
            <div className="hidden lg:flex flex-col items-center gap-4 absolute right-6 top-1/2 -translate-y-1/2 z-20">
                {techStack.map(({ name, Icon, color }) => (
                    <div
                        key={name}
                        title={name}
                        className="p-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:scale-110 hover:border-orange-500/40 transition-all"
                    >
                        <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                ))}
            </div>

            {/* Main Left Content */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 my-auto py-8 sm:py-12">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="max-w-2xl"
                >
                    {/* Status Pill */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-medium text-slate-200">Available for opportunities</span>
                        <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    </div>

                    {/* Hero Name: ANSH (bold italic) + Patel (orange cursive) */}
                    <h1 className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 leading-none mb-4">
                        <span className="font-display font-black italic uppercase tracking-tight text-white text-5xl sm:text-7xl lg:text-[5.5rem]">
                            ANSH
                        </span>
                        <span
                            className="text-orange-500 font-bold text-6xl sm:text-8xl lg:text-[6.5rem]"
                            style={{ fontFamily: "'Caveat', cursive", lineHeight: 0.85 }}
                        >
                            Patel
                        </span>
                    </h1>

                    {/* Role Subtitle + Line */}
                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase text-slate-300">
                            Full Stack Developer
                        </span>
                        <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-white/40 to-transparent" />
                    </div>

                    {/* Tagline */}
                    <p className="text-2xl sm:text-3xl font-bold text-white mb-3">
                        Code. Build. <span className="italic text-orange-400">Innovate.</span>
                    </p>

                    {/* Bio */}
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md mb-8">
                        I'm a passionate developer who loves turning ideas into innovative digital experiences.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-3.5 mb-10">
                        <Link
                            to="/projects"
                            onClick={() => scrollToSection('projects')}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-black font-bold text-sm shadow-[0_0_25px_rgba(249,115,22,0.4)] hover:scale-105 transition-transform"
                        >
                            <span>View My Projects</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            to="/contact"
                            onClick={() => scrollToSection('contact')}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/20 hover:border-orange-500/50 hover:bg-white/10 text-white font-semibold text-sm transition-all"
                        >
                            <span>Let's Connect</span>
                            <Send className="w-4 h-4 text-orange-400" />
                        </Link>
                    </div>

                    {/* Stats Row */}
                    <div className="flex flex-wrap items-center gap-6 sm:gap-10 mb-8">
                        <div className="flex items-center gap-3">
                            <Code2 className="w-5 h-5 text-orange-500 shrink-0" />
                            <div>
                                <div className="text-lg sm:text-xl font-extrabold text-white leading-tight">6+</div>
                                <div className="text-xs text-slate-400">Projects Completed</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-orange-500 shrink-0" />
                            <div>
                                <div className="text-lg sm:text-xl font-extrabold text-white leading-tight">3+</div>
                                <div className="text-xs text-slate-400">Hackathon Wins</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Star className="w-5 h-5 text-orange-500 shrink-0" />
                            <div>
                                <div className="text-lg sm:text-xl font-extrabold text-white leading-tight">100%</div>
                                <div className="text-xs text-slate-400">Dedication</div>
                            </div>
                        </div>
                    </div>

                    {/* Compact Social Links */}
                    <div className="flex items-center gap-2.5">
                        {socials.map(({ Icon, href, label }) => (
                            <a
                                key={label}
                                href={href}
                                target={label !== 'Email' ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-orange-500/50 text-slate-300 hover:text-orange-400 transition-colors"
                            >
                                <Icon className="w-4 h-4" />
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Bottom-right Scroll Down Mouse Indicator */}
            <button
                onClick={() => scrollToSection('about')}
                aria-label="Scroll Down"
                className="hidden sm:flex flex-col items-center gap-1.5 absolute right-14 bottom-20 z-20 text-slate-400 hover:text-orange-400 transition-colors cursor-pointer"
            >
                <span className="text-[11px] font-medium tracking-wider">Scroll Down</span>
                <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        className="w-1 h-2 rounded-full bg-orange-400"
                    />
                </div>
            </button>

            {/* Bottom Tech Stack Strip */}
            <div className="relative z-10 w-full border-t border-white/10 bg-[#090a0f]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Tech Stack :
                    </span>
                    <div className="flex flex-wrap items-center gap-5 sm:gap-8">
                        {techStack.map(({ name, Icon, color }) => (
                            <div key={name} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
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
