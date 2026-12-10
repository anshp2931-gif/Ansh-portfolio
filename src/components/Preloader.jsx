import { useCallback, useEffect, useRef, useState } from 'react';
import PathDrawingPortfolioHero from './ui/path-drawing-portfolio-hero';
import './Preloader.css';

/**
 * Path-drawing ANSH preloader with 0-100 counter synchronized to SVG draw progress.
 * Waits until ANSH is 100% drawn before smoothly fading out into the Hero section,
 * with a safety fallback timeout so it can never remain stuck.
 */
const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [exiting, setExiting] = useState(false);
    const finishedRef = useRef(false);
    const mountedAtRef = useRef(Date.now());

    const triggerExit = useCallback(() => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        setProgress(100);
        const elapsed = Date.now() - mountedAtRef.current;
        const minHold = Math.max(0, 1850 - elapsed);
        setTimeout(() => {
            setExiting(true);
            setTimeout(() => onComplete?.(), 420);
        }, minHold + 280);
    }, [onComplete]);

    const handleDrawProgress = useCallback((ratio) => {
        if (finishedRef.current) return;
        const pct = Math.min(100, Math.max(0, Math.round(ratio * 100)));
        setProgress(pct);
    }, []);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setProgress(100);
            const quick = setTimeout(() => {
                setExiting(true);
                setTimeout(() => onComplete?.(), 150);
            }, 250);
            return () => clearTimeout(quick);
        }

        // Hard fallback safety timer so the preloader can never get stuck
        const safetyTimer = setTimeout(() => {
            triggerExit();
        }, 4800);

        return () => clearTimeout(safetyTimer);
    }, [onComplete, triggerExit]);

    return (
        <div
            className={`ansh-preloader ${exiting ? 'is-exiting' : ''}`}
            aria-label="Loading portfolio"
            role="status"
        >
            <PathDrawingPortfolioHero
                brand="ANSH"
                eyebrow="Portfolio"
                tagline="Full Stack Developer & AI Integrator"
                fromColor="#141414"
                toColor="#71717a"
                durationSec={2.1}
                onDrawProgress={handleDrawProgress}
                onDrawComplete={triggerExit}
                className="min-h-screen w-full"
            />

            <div className="ansh-counter">{String(progress).padStart(2, '0')} / 100</div>
        </div>
    );
};

export default Preloader;
