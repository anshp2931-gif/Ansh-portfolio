import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { Menu, X, Home, User, Code2, Award, FolderKanban, Trophy, Mail, FileText } from 'lucide-react';

const navItems = [
    { label: 'Home',         path: '/',             section: 'home',         Icon: Home },
    { label: 'About',        path: '/about',        section: 'about',        Icon: User },
    { label: 'Skills',       path: '/skills',       section: 'skills',       Icon: Code2 },
    { label: 'Certificates', path: '/certificates', section: 'certificates', Icon: Award },
    { label: 'Projects',     path: '/projects',     section: 'projects',     Icon: FolderKanban },
    { label: 'Hackathons',   path: '/hackathons',   section: 'hackathons',   Icon: Trophy },
    { label: 'Contact',      path: '/contact',      section: 'contact',      Icon: Mail },
];

const Logo = memo(() => {
    const lenis = useLenis();
    const handleLogoClick = () => {
        if (lenis) {
            lenis.scrollTo(0, { duration: 1.0 });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <Link to="/" onClick={handleLogoClick} aria-label="Ansh Patel Home" className="flex items-center gap-1.5 group">
            <span className="font-display font-black italic text-2xl sm:text-3xl tracking-tighter text-white group-hover:opacity-90 transition-opacity">
                A<span className="text-orange-500">P</span>
            </span>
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
            className={`relative flex items-center gap-1.5 px-3 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 ${
                isActive
                    ? 'text-orange-400 bg-orange-500/15 border border-orange-500/40 shadow-[0_0_16px_rgba(249,115,22,0.25)]'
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
    const lenis = useLenis();

    useEffect(() => {
        const handle = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handle, { passive: true });
        return () => window.removeEventListener('scroll', handle);
    }, []);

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
                scrolled ? 'py-3 bg-[#090a0f]/80 backdrop-blur-xl border-b border-white/5' : 'py-5 bg-transparent'
            }`}>
                <div className="mx-auto max-w-7xl px-4 sm:px-8 flex items-center justify-between gap-4">
                    {/* Left AP Logo */}
                    <Logo />

                    {/* Center Floating Glass Pill Nav */}
                    <nav
                        aria-label="Primary Navigation"
                        className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#12141c]/85 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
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

                    {/* Right Resume Pill + Mobile Hamburger */}
                    <div className="flex items-center gap-2.5">
                        <a
                            href="https://drive.google.com/file/d/1Bfx1FGKSZ4_r5c3B28ntVoY3y2s4gdTn/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#12141c]/85 border border-white/10 hover:border-orange-500/50 text-xs font-semibold text-slate-200 hover:text-orange-400 transition-all"
                        >
                            <FileText className="w-3.5 h-3.5 text-orange-400" />
                            <span>Resume</span>
                        </a>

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
                            <a
                                href="https://drive.google.com/file/d/1Bfx1FGKSZ4_r5c3B28ntVoY3y2s4gdTn/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-orange-400 hover:bg-white/5"
                            >
                                <FileText className="w-4 h-4" />
                                <span>Resume</span>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;
