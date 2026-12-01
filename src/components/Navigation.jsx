import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { Menu, X, Home, Code2, Trophy, Folder, FolderKanban, Mail, Sun } from 'lucide-react';

const navItems = [
    { label: 'Home',         path: '/',             section: 'home',         Icon: Home },
    { label: 'Skills',       path: '/skills',       section: 'skills',       Icon: Code2 },
    { label: 'Certificates', path: '/certificates', section: 'certificates', Icon: Trophy },
    { label: 'Projects',     path: '/projects',     section: 'projects',     Icon: Folder },
    { label: 'Experience',   path: '/hackathons',   section: 'hackathons',   Icon: FolderKanban },
    { label: 'Contact',      path: '/contact',      section: 'contact',      Icon: Mail },
];

const Logo = memo(() => {
    const lenis = useLenis();
    const handleLogoClick = () => {
        if (lenis) lenis.scrollTo(0, { duration: 1.0 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Link to="/" onClick={handleLogoClick} aria-label="Ansh Patel Home" className="flex items-center group">
            {/* Sharp geometric AP monogram matching reference */}
            <svg width="42" height="32" viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform group-hover:scale-105">
                <path d="M6 42L24 6H31L18 34H30L27 42H6Z" fill="#FFFFFF" />
                <path d="M26 42L34 6H48C55 6 59 10 58 17C57 24 51 28 43 28H35L32 42H26ZM37 22H43C47 22 50 20 51 17C51.5 14 49 12 45 12H39L37 22Z" fill="#F97316" />
            </svg>
        </Link>
    );
});
Logo.displayName = 'Logo';

const NavLink = memo(({ label, path, section, activeSection, Icon }) => {
    const location = useLocation();
    const lenis = useLenis();
    const isActive = activeSection === section || (location.pathname === path && activeSection === 'home' && path === '/');

    const handleClick = () => {
        if (path === '/') {
            if (lenis) lenis.scrollTo(0, { duration: 1.0 });
            else window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const el = document.getElementById(section);
            if (el) {
                if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.0 });
                else el.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <Link
            to={path}
            onClick={handleClick}
            className={`relative flex items-center gap-2 px-4 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 ${
                isActive
                    ? 'text-orange-400 bg-orange-500/15 border border-orange-500/60 shadow-[0_0_16px_rgba(249,115,22,0.25)]'
                    : 'text-slate-300 hover:text-white border border-transparent hover:bg-white/5'
            }`}
        >
            <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-orange-400' : 'text-slate-400'}`} />
            <span>{label}</span>
        </Link>
    );
});
NavLink.displayName = 'NavLink';

const Navigation = ({ activeSection }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [lightAccent, setLightAccent] = useState(false);
    const lenis = useLenis();

    useEffect(() => {
        const handle = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handle, { passive: true });
        return () => window.removeEventListener('scroll', handle);
    }, []);

    const toggleTheme = () => {
        setLightAccent(prev => {
            const next = !prev;
            document.documentElement.classList.toggle('light', next);
            return next;
        });
    };

    const handleMobileNavClick = (path, section) => {
        setMobileOpen(false);
        if (path === '/') {
            if (lenis) lenis.scrollTo(0, { duration: 1.0 });
            else window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const el = document.getElementById(section);
            if (el) {
                if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.0 });
                else el.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? 'py-3 bg-[#090a0f]/85 backdrop-blur-xl border-b border-white/5' : 'py-5 bg-transparent'
            }`}>
                <div className="mx-auto max-w-7xl px-4 sm:px-8 flex items-center justify-between gap-4">
                    {/* Left AP Logo */}
                    <Logo />

                    {/* Center Floating Glass Pill Nav */}
                    <nav
                        aria-label="Primary Navigation"
                        className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#14161f]/80 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
                    >
                        {navItems.map(({ label, path, section, Icon }) => (
                            <NavLink
                                key={label}
                                label={label}
                                path={path}
                                section={section}
                                activeSection={activeSection}
                                Icon={Icon}
                            />
                        ))}
                    </nav>

                    {/* Right Theme Toggle Pill + Mobile Hamburger */}
                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="hidden sm:flex items-center w-14 h-7 rounded-full bg-[#1a1c24]/90 border border-white/15 p-1 transition-colors cursor-pointer"
                        >
                            <span
                                className={`flex items-center justify-center w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/60 transition-transform duration-200 ${
                                    lightAccent ? 'translate-x-7' : 'translate-x-0'
                                }`}
                            >
                                <Sun className="w-3 h-3 text-orange-400" />
                            </span>
                        </button>

                        <button
                            onClick={() => setMobileOpen(o => !o)}
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                            className="lg:hidden p-2.5 rounded-full bg-[#12141c]/90 border border-white/10 hover:border-orange-500/40 transition-colors"
                        >
                            {mobileOpen
                                ? <X className="w-5 h-5 text-orange-400" />
                                : <Menu className="w-5 h-5 text-orange-400" />
                            }
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile dropdown */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.18 }}
                        className="fixed top-20 left-4 right-4 lg:hidden z-40"
                    >
                        <div className="bg-[#0d0f17]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-3 flex flex-col gap-1 shadow-2xl">
                            {navItems.map(({ label, path, section, Icon }) => {
                                const isActive = activeSection === section;
                                return (
                                    <Link
                                        key={label}
                                        to={path}
                                        onClick={() => handleMobileNavClick(path, section)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-colors ${
                                            isActive
                                                ? 'bg-orange-500/15 border border-orange-500/40 text-orange-400'
                                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span>{label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;
