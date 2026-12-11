import { useEffect, useState, useCallback, useMemo, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ReactLenis, useLenis } from 'lenis/react';
import { seoConfig } from './config/seoConfig';
import OrvanteHome from './components/OrvanteHome';
import Preloader from './components/Preloader';
import './index.css';

// Code-split below-the-fold sections for faster initial load
const AsteroidBeltPlanet = lazy(() => import('./components/ui/asteroid-belt-planet'));
const CustomCursor = lazy(() => import('./components/CustomCursor'));
import About from './components/About';
const Skills = lazy(() => import('./components/Skills'));
const Education = lazy(() => import('./components/Education'));
const Projects = lazy(() => import('./components/Projects'));
const FullStackProjects = lazy(() => import('./components/FullStackProjects'));
const Figma = lazy(() => import('./components/Figma'));
const Github = lazy(() => import('./components/Github'));
const Hackathon = lazy(() => import('./components/Hackathon'));
const Certificates = lazy(() => import('./components/Certificates'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

// Lightweight fallback — avoids layout shift while sections load
const SectionFallback = () => (
  <div className="py-24 flex items-center justify-center" aria-hidden="true">
    <div className="w-8 h-8 rounded-full border-2 border-electric-cyan/30 border-t-electric-cyan animate-spin" />
  </div>
);

// Isolated SEO head updater so section intersection never re-renders the main App tree
const SeoHead = ({ pathname, showPreloader }) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (showPreloader) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            break;
          }
        }
      },
      { root: null, rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    const sections = ['home', 'about', 'skills', 'projects', 'hackathons', 'education', 'github', 'certificates', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showPreloader]);

  const currentMetadata = useMemo(() => {
    if (pathname === '/') {
      return seoConfig[activeSection] || seoConfig.home;
    }
    const path = pathname.split('/')[1];
    return seoConfig[path] || seoConfig.home;
  }, [pathname, activeSection]);

  const cleanPath = pathname.toLowerCase();
  const canonicalUrl =
    cleanPath === '/' || cleanPath === '/home'
      ? 'https://anshpatel.cv/'
      : `https://anshpatel.cv${cleanPath}`;

  return (
    <Helmet>
      <title>{currentMetadata.title}</title>
      <meta name="description" content={currentMetadata.description} />
      <meta name="keywords" content="Ansh Patel, Ansh Patel portfolio, Ansh Patel developer, Full Stack Developer, AI Integrator, React Developer, Web Developer Gujarat, Gandhinagar developer, Swami Narayan University, HackSprint 3rd Rank, UI UX designer" />
      <meta name="author" content="Ansh Patel" />
      <meta name="theme-color" content="#f4f4f5" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={currentMetadata.title} />
      <meta property="og:description" content={currentMetadata.description} />
      <meta property="og:image" content="https://anshpatel.cv/ansh.png" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="twitter:title" content={currentMetadata.title} />
      <meta property="twitter:description" content={currentMetadata.description} />
      <meta property="twitter:image" content="https://anshpatel.cv/ansh.png" />
    </Helmet>
  );
};

const LENIS_OPTIONS = {
  lerp: 0.1,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1,
  syncTouch: false,
  infinite: false,
};

const BELT_BG_PARAMS = {
  ink: '#8e8e93',
  background: '#f4f4f5',
  center: [0.55, 0.5],
  size: 0.92,
  rocks: 900,
  dust: 0.15,
  haze: 0.4,
  stars: 0,
  speed: 0.6,
};

function App() {
  const location = useLocation();
  const lenis = useLenis();
  const [showPreloader, setShowPreloader] = useState(true);
  const handlePreloaderComplete = useCallback(() => setShowPreloader(false), []);

  useEffect(() => {
    if (showPreloader) return;

    const path = location.pathname.replace(/^\//, '').toLowerCase();
    const targetId = path === '' || path === 'home' ? 'home' : path;

    const scrollToTarget = () => {
      if (targetId === 'home') {
        if (lenis) {
          lenis.scrollTo(0, { immediate: false, duration: 1.0 });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -60, immediate: false, duration: 1.0 });
          } else {
            el.scrollIntoView({ behavior: 'auto' });
          }
        }
      }
    };

    const timer = setTimeout(scrollToTarget, 60);
    return () => clearTimeout(timer);
  }, [location.pathname, showPreloader, lenis]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (!isMobile) {
      document.body.style.cursor = 'none';
    }
  }, []);

  return (
    <>
      <SeoHead pathname={location.pathname} showPreloader={showPreloader} />

      {showPreloader && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}
      <ReactLenis root options={LENIS_OPTIONS}>
    <div className="relative min-h-screen">
      {/* Asteroid Belt Planet Background: starts at #statement, balanced opacity on black & white, spins on scroll */}
      <div className="fixed inset-0 z-20 pointer-events-none" aria-hidden="true">
        <Suspense fallback={null}>
          <AsteroidBeltPlanet
            height="100vh"
            transparent
            scrollSpin
            respectReducedMotion={false}
            startSelector="#statement"
            visibleOpacity={0.26}
            interactive={false}
            shatter={false}
            renderScale={0.55}
            params={BELT_BG_PARAMS}
          />
        </Suspense>
      </div>

      {/* Custom Cursor */}
      <Suspense fallback={null}>
        <CustomCursor />
      </Suspense>

      <main id="main-content">
        <Routes>
          <Route path="/" element={
            <>
              <OrvanteHome />
              <Suspense fallback={<SectionFallback />}>
                <About />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Skills />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Projects />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Hackathon />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Education />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Github />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Certificates />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Contact />
              </Suspense>
            </>
          } />
          {/* Fallback route - redirects to home */}
          <Route path="*" element={
            <>
              <OrvanteHome />
              <Suspense fallback={<SectionFallback />}>
                <About />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Skills />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Projects />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Hackathon />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Education />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Github />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Certificates />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Contact />
              </Suspense>
            </>
          } />
        </Routes>
      </main>

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </div>
    </ReactLenis>
    </>
  );
}

export default App;
