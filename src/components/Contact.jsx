import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Send, AlertCircle, CheckCircle, ArrowUpRight } from "lucide-react";
import { seoConfig } from "../config/seoConfig";
import "./Contact.css";

const HERO_STILL_URL =
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031618_8ce6dca1-972d-429d-8d13-bf0691c37848.png&w=2400&q=88";
const ROCK_SPRITE_URL =
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025635_82593f6a-1cf7-41c1-94ac-96fb89ebfd1a.png&w=2400&q=85";
const LANDSCAPE_STILL_URL =
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82";

const connectHotspots = [
    { label: "Direct Email", value: "anshp2931@gmail.com", href: "mailto:anshp2931@gmail.com" },
    { label: "GitHub", value: "@anshp2931-gif", href: "https://github.com/anshp2931-gif" },
    { label: "LinkedIn", value: "Ansh Patel", href: "https://www.linkedin.com/in/ansh-patel-059b1b399/" },
    { label: "YouTube", value: "@anshpatel_q4q", href: "https://youtube.com/@anshpatel_q4q" },
];

const featureLinks = [
    { idx: "01", label: "Email · anshp2931@gmail.com", href: "mailto:anshp2931@gmail.com" },
    { idx: "02", label: "GitHub · anshp2931-gif", href: "https://github.com/anshp2931-gif" },
    { idx: "03", label: "LinkedIn · ansh-patel-059b1b399", href: "https://www.linkedin.com/in/ansh-patel-059b1b399/" },
    { idx: "04", label: "LeetCode · oQmSnXIgw9", href: "https://leetcode.com/u/oQmSnXIgw9/" },
    { idx: "05", label: "Resume · View PDF", href: "https://drive.google.com/file/d/1fCcBY8l-1HdGgE3rEf-8IIy_OfCFEFlR/view?usp=sharing" },
];

const Contact = () => {
    const panelRef = useRef(null);
    const tiltCardRef = useRef(null);
    const [activeHotspot, setActiveHotspot] = useState(0);
    const [statsAnimated, setStatsAnimated] = useState(false);
    const [counts, setCounts] = useState({ frontend: 0, fullstack: 0, hackathons: 0, dedication: 0 });

    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState("");

    // Count-up stats when white panel enters view
    useEffect(() => {
        const el = panelRef.current;
        if (!el || statsAnimated) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStatsAnimated(true);
                    let start = null;
                    const step = (ts) => {
                        if (!start) start = ts;
                        const p = Math.min((ts - start) / 1400, 1);
                        const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
                        setCounts({
                            frontend: Math.round(6 * ease),
                            fullstack: Math.round(2 * ease),
                            hackathons: Math.round(4 * ease),
                            dedication: Math.round(100 * ease),
                        });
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
    }, [statsAnimated]);

    const handleCardMove = (e) => {
        const card = tiltCardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    };

    const handleCardLeave = () => {
        if (tiltCardRef.current) {
            tiltCardRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
        }
    };

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            const response = await fetch("https://formspree.io/f/xgoprdje", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSubmitted(true);
                setIsSubmitting(false);
                setTimeout(() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", message: "" });
                }, 3500);
            } else {
                throw new Error("Failed to send");
            }
        } catch {
            setError("Failed to send message. Please email directly at anshp2931@gmail.com");
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="moss-contact">
            <Helmet>
                <title>{seoConfig.contact.title}</title>
                <meta name="description" content={seoConfig.contact.description} />
            </Helmet>

            {/* ── MISTY MOSS ISLAND STAGE ── */}
            <div className="moss-stage">
                <img src={HERO_STILL_URL} alt="" aria-hidden="true" className="moss-hero-bg" />
                <div className="moss-mist-layer" aria-hidden="true" />

                {/* Floating Rock Sprites */}
                <div className="moss-rock moss-rock-1" aria-hidden="true">
                    <div className="moss-rock-bob">
                        <img
                            src={ROCK_SPRITE_URL}
                            alt=""
                            style={{
                                position: "absolute",
                                maxWidth: "none",
                                width: `${(1200 / 260) * 100}%`,
                                left: `${(-30 / 260) * 100}%`,
                                top: `${(-200 / 295) * 100}%`,
                            }}
                        />
                    </div>
                </div>
                <div className="moss-rock moss-rock-3" aria-hidden="true">
                    <div className="moss-rock-bob">
                        <img
                            src={ROCK_SPRITE_URL}
                            alt=""
                            style={{
                                position: "absolute",
                                maxWidth: "none",
                                width: `${(1200 / 265) * 100}%`,
                                left: `${(-895 / 265) * 100}%`,
                                top: `${(-240 / 270) * 100}%`,
                            }}
                        />
                    </div>
                </div>

                {/* Top Row: Chip + Headline + HUD Coordinates */}
                <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row md:items-start justify-between gap-8">
                    <div>
                        <span className="moss-chip">Let&apos;s Connect</span>
                        <h2
                            className="mt-4 font-semibold text-[#141414]"
                            style={{
                                fontSize: "clamp(38px, 5vw, 72px)",
                                lineHeight: 0.94,
                                letterSpacing: "-0.045em",
                                textShadow: "0 2px 18px rgba(255,255,255,0.75)",
                            }}
                        >
                            Build the Next
                            <br />
                            Big Product Together
                        </h2>
                    </div>

                    {/* Mossline HUD Coordinates */}
                    <div className="moss-hud self-start bg-white/80 backdrop-blur-md rounded-lg border border-black/10 shadow-sm">
                        <div className="moss-hud-brackets" />
                        <span className="moss-chip">Gandhinagar · IN</span>
                        <pre
                            className="moss-mono mt-3 text-[11px] leading-relaxed tracking-[0.12em] text-[#141414] font-medium"
                        >
                            {`LAT  23.2156° N\nLON  72.6369° E\nOPEN FOR HIRE · 2026`}
                        </pre>
                    </div>
                </div>

                {/* Middle/Bottom: 4 Interactive Lime Hotspots + Left Caption */}
                <div className="relative z-10 max-w-6xl mx-auto w-full mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                    <div
                        className="pl-4 border-l-2 border-[#c6f35c] moss-mono text-[11.5px] leading-[1.75] tracking-[0.13em] uppercase text-[#10291a] bg-white/45 backdrop-blur-sm py-2 pr-4 rounded-r"
                    >
                        Full Stack Developer &amp; AI Integrator.
                        <br />
                        B.Tech CSE · Swami Narayan University.
                        <br />
                        Available for freelance &amp; full-time roles.
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {connectHotspots.map((spot, idx) => (
                            <a
                                key={spot.label}
                                href={spot.href}
                                target={spot.label !== "Direct Email" ? "_blank" : undefined}
                                rel="noopener noreferrer"
                                onMouseEnter={() => setActiveHotspot(idx)}
                                className={`moss-hotspot ${activeHotspot === idx ? "is-on" : ""}`}
                            >
                                <span className="moss-hotspot-dot">
                                    <span className="block w-2.5 h-[1.6px] bg-white" />
                                    <span className="block w-[1.6px] h-2.5 bg-white absolute" />
                                </span>
                                <span className="moss-hotspot-pill">
                                    <span>{spot.label}</span>
                                    <em className="moss-hotspot-val not-italic">{spot.value}</em>
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── WHITE ROUNDED SOLUTIONS-STYLE CONTACT PANEL ── */}
            <div ref={panelRef} className="moss-panel">
                <div className="max-w-6xl mx-auto">
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div>
                            <span className="moss-chip">Direct Channels</span>
                            <h3
                                className="mt-4 font-medium text-[#10291a]"
                                style={{
                                    fontSize: "clamp(30px, 3.8vw, 54px)",
                                    lineHeight: 1,
                                    letterSpacing: "-0.04em",
                                    maxWidth: 600,
                                }}
                            >
                                Ready to collaborate on your next web or AI project
                            </h3>
                        </div>
                        <p className="text-[15px] leading-relaxed text-[#4a5a4f] max-w-sm">
                            Drop a message below or connect directly via email, GitHub, or LinkedIn — I usually respond within 24 hours.
                        </p>
                    </div>

                    {/* Main Grid: Left Feature List + Tilt Card | Right Contact Form */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
                        {/* Left Column (5 cols) */}
                        <div className="lg:col-span-5 flex flex-col gap-6">
                            {/* Tilt Landscape Card */}
                            <div
                                ref={tiltCardRef}
                                onMouseMove={handleCardMove}
                                onMouseLeave={handleCardLeave}
                                className="moss-tilt-card"
                            >
                                <div
                                    className="moss-tilt-bg"
                                    style={{ backgroundImage: `url(${LANDSCAPE_STILL_URL})` }}
                                />
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background:
                                            "linear-gradient(180deg, rgba(10,25,15,0.45), transparent 40%, rgba(10,25,15,0.82))",
                                    }}
                                />
                                <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                                    <div className="flex items-center justify-between">
                                        <span className="moss-mono text-[10.5px] tracking-[0.14em] uppercase text-white/90">
                                            [Ansh Patel · Portfolio]
                                        </span>
                                        <a
                                            href="mailto:anshp2931@gmail.com"
                                            aria-label="Email Ansh Patel"
                                            className="w-7 h-7 rounded-full bg-[#c6f35c] text-[#10291a] flex items-center justify-center"
                                        >
                                            <ArrowUpRight className="w-4 h-4" />
                                        </a>
                                    </div>
                                    <div>
                                        <div className="text-xl font-medium tracking-tight">
                                            Field Station · Gandhinagar
                                        </div>
                                        <p className="text-xs text-white/80 mt-1">
                                            MERN Stack · AI Integration · UI/UX Engineering
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* 5-Row Feature Links */}
                            <div className="moss-feats">
                                {featureLinks.map((row) => (
                                    <a
                                        key={row.idx}
                                        href={row.href}
                                        target={row.idx !== "01" ? "_blank" : undefined}
                                        rel="noopener noreferrer"
                                        className="moss-feat-row"
                                    >
                                        <span className="opacity-60">{row.idx}</span>
                                        <span className="truncate">{row.label}</span>
                                        <span className="moss-feat-arrow">→</span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Right Column (7 cols): Formspree Contact Form */}
                        <div className="lg:col-span-7 bg-[#f6f7f4] border border-[#10291a]/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <span className="moss-chip">Send A Message</span>
                                    <span className="moss-mono text-[10.5px] text-[#2c4434]">
                                        RESPONSE &lt; 24H
                                    </span>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label
                                                htmlFor="contact-name"
                                                className="block moss-mono text-[10.5px] tracking-[0.14em] uppercase text-[#2c4434] mb-2"
                                            >
                                                Your Name
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Ansh Patel"
                                                className="w-full px-4 py-3 bg-white border border-[#10291a]/15 rounded-md text-sm text-[#10291a] focus:outline-none focus:border-[#10291a]"
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                className="block moss-mono text-[10.5px] tracking-[0.14em] uppercase text-[#2c4434] mb-2"
                                            >
                                                Your Email
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="you@example.com"
                                                className="w-full px-4 py-3 bg-white border border-[#10291a]/15 rounded-md text-sm text-[#10291a] focus:outline-none focus:border-[#10291a]"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="block moss-mono text-[10.5px] tracking-[0.14em] uppercase text-[#2c4434] mb-2"
                                        >
                                            Project Details / Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            rows={5}
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell me about your project, role, or idea..."
                                            className="w-full px-4 py-3 bg-white border border-[#10291a]/15 rounded-md text-sm text-[#10291a] focus:outline-none focus:border-[#10291a] resize-none"
                                        />
                                    </div>

                                    {error && (
                                        <div className="flex items-center gap-2 text-xs text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-md">
                                            <AlertCircle className="w-4 h-4 shrink-0" />
                                            <span>{error}</span>
                                        </div>
                                    )}

                                    {isSubmitted && (
                                        <div className="flex items-center gap-2 text-xs text-[#10291a] bg-[#c6f35c]/40 border border-[#a9dd3a] px-3.5 py-2.5 rounded-md">
                                            <CheckCircle className="w-4 h-4 shrink-0 text-[#4f8a12]" />
                                            <span>Message sent! Thanks for reaching out — I&apos;ll reply soon.</span>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[#10291a] hover:bg-[#1e462e] text-white moss-mono text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer disabled:opacity-60"
                                    >
                                        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                                        <Send className="w-3.5 h-3.5 text-[#c6f35c]" />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Bottom 4-Column Mossline Count-Up Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-6 border-t border-[#e0e5e0]">
                        <div>
                            <div className="text-4xl font-medium tracking-[-0.04em] text-[#10291a]">
                                {counts.frontend}+
                            </div>
                            <div className="moss-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6a7a6f] mt-1">
                                Frontend Builds
                            </div>
                        </div>
                        <div>
                            <div className="text-4xl font-medium tracking-[-0.04em] text-[#10291a]">
                                {counts.fullstack}+
                            </div>
                            <div className="moss-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6a7a6f] mt-1">
                                Full Stack Apps
                            </div>
                        </div>
                        <div>
                            <div className="text-4xl font-medium tracking-[-0.04em] text-[#10291a]">
                                {counts.hackathons}+
                            </div>
                            <div className="moss-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6a7a6f] mt-1">
                                Hackathons Built
                            </div>
                        </div>
                        <div>
                            <div className="text-4xl font-medium tracking-[-0.04em] text-[#10291a]">
                                {counts.dedication}%
                            </div>
                            <div className="moss-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6a7a6f] mt-1">
                                Dedication
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
