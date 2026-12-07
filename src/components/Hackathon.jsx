import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { seoConfig } from '../config/seoConfig';

import codinggitaImg from '../assets/codinggita.jpg';
import thirdpriceImg from '../assets/thirdprice.jpg';
import groupImg from '../assets/group.jpg';
import KalixLogo from '../assets/kalix.png';
import k1 from '../assets/k1.png';
import k2 from '../assets/k2.png';
import k3 from '../assets/k3.png';
import k4 from '../assets/k4.jpg';
import PlantPalLogo from '../assets/Plantpal.png';
import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';
import p3 from '../assets/p3.png';
import p4 from '../assets/p4.png';
import Gu1 from '../assets/Gu1.jpeg';
import Gu2 from '../assets/Gu2.jpeg';

const hackathons = [
  {
    title: 'HackSprint',
    rankBadge: '3rd Rank Winner',
    subtitle: "3rd Rank · CodingGita HackSprint '26",
    date: 'June 2026',
    description:
      "Secured 3rd Rank out of competing teams with Team Syntax Squad! Built Tales Beyond the Tomb — a real-time multiplayer horror mystery game featuring live WebRTC voice chat, AI-generated clues, and suspect voting.",
    tags: ['React', 'Node.js', 'Socket.IO', 'WebRTC', 'AI Integration'],
    gallery: ['/hacksprint-award.jpg', codinggitaImg, thirdpriceImg, groupImg],
    links: {
      github: 'https://github.com/anshp2931-gif/syntaxsquad',
      live: 'https://tales-beyond-the-tomb-syntax-squad.vercel.app/',
    },
  },
  {
    title: 'Kalix AI',
    rankBadge: 'Finalist Build',
    subtitle: 'Swaminarayan University Hackathon',
    date: 'Jan 2026',
    description:
      'Developed an AI-powered platform focused on intelligent automation and user-centric workflows with scalable full-stack architecture.',
    tags: ['React', 'AI Integration', 'Full Stack', 'Tailwind CSS'],
    gallery: [KalixLogo, k1, k2, k3, k4],
    links: {
      github: 'https://github.com/Dev1822/Kalix',
      live: 'https://kalix-syntax-squad.vercel.app/',
    },
  },
  {
    title: 'Plant Pal',
    rankBadge: 'AI Vision',
    subtitle: 'AI Plant Care Assistant',
    date: 'Jan 2026',
    description:
      'Created an AI-driven plant care assistant that analyzes plant conditions and provides smart recommendations for watering, sunlight, and maintenance.',
    tags: ['React', 'AI Vision', 'Node.js', 'Smart Care'],
    gallery: [PlantPalLogo, p1, p2, p3, p4],
    links: {
      github: 'https://github.com/Dev1822/PlantPal',
      live: 'https://plant-pal-ten.vercel.app/',
    },
  },
  {
    title: 'RapidResQ',
    rankBadge: 'Emergency Tech',
    subtitle: 'Gandhinagar University Hackathon',
    date: 'Jan 2026',
    description:
      'Built an intelligent emergency response system that detects call failures and reroutes them in real time with accurate location tracking.',
    tags: ['React', 'Real-Time Tracking', 'Emergency Tech', 'REST API'],
    gallery: [Gu1, Gu2],
    links: {
      github: 'https://github.com/PalDPathak404/RapidResQ',
      live: 'https://rapidresq-prime.vercel.app/',
    },
  },
];

const HackathonCard = ({ item, index }) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = item.gallery.length;

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [total, isPaused]);

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIdx((prev) => (prev + 1) % total);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.12 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group rounded-2xl overflow-hidden bg-[#f4f4f5] border border-neutral-200 hover:border-neutral-400 hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      {/* Swapping Photo Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200">
        <AnimatePresence mode="wait">
          <motion.img
            key={item.gallery[photoIdx]}
            src={item.gallery[photoIdx]}
            alt={`${item.title} photo ${photoIdx + 1}`}
            initial={{ opacity: 0.25, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.45 }}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Rank / Achievement Badge */}
        <div
          className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider shadow-sm ${
            item.rankBadge.includes('3rd')
              ? 'bg-[#141414] text-white border border-white/20'
              : 'bg-white/92 text-[#141414] border border-neutral-200 backdrop-blur-md'
          }`}
        >
          {item.rankBadge.includes('3rd') && <Award className="w-3.5 h-3.5 text-amber-400" />}
          <span>{item.rankBadge}</span>
        </div>

        {/* Photo Counter */}
        {total > 1 && (
          <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/90 text-[#141414] border border-neutral-200 backdrop-blur-md">
            {photoIdx + 1} / {total}
          </div>
        )}

        {/* Prev / Next Swap Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 text-[#141414] border border-neutral-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#141414] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 text-[#141414] border border-neutral-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#141414] hover:text-white cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Dots Indicator */}
        {total > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-sm">
            {item.gallery.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPhotoIdx(idx);
                }}
                aria-label={`Show photo ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === photoIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Body with Full Details */}
      <div className="p-6 flex flex-col flex-1 justify-between gap-4 bg-white">
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="text-xl font-bold text-[#141414]">{item.title}</h3>
            <span className="text-xs font-mono text-neutral-500">{item.date}</span>
          </div>
          <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
            {item.subtitle}
          </p>
          <p className="text-sm text-neutral-700 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-neutral-100 text-neutral-700 border border-neutral-200"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-neutral-200">
            {item.links?.live && (
              <a
                href={item.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#141414] text-white hover:bg-neutral-800 transition-colors"
              >
                <span>Live Project</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {item.links?.github && (
              <a
                href={item.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-neutral-300 text-[#141414] hover:bg-neutral-100 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Hackathon = () => {
  return (
    <>
      <Helmet>
        <title>{seoConfig.hackathons.title}</title>
        <meta name="description" content={seoConfig.hackathons.description} />
      </Helmet>

      <section
        id="hackathons"
        className="py-24 px-5 sm:px-8 md:px-12 bg-white text-[#141414] border-t border-neutral-200"
      >
        <div className="max-w-6xl mx-auto">
          {/* Larger Editorial Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-neutral-500 mb-3">
                ● Competitive Builds &amp; Wins
              </span>
              <h2
                className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[#141414]"
                style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}
              >
                Hackathons
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              3rd Rank at CodingGita HackSprint &apos;26 and rapid full-stack + AI prototypes built across national hackathons.
            </p>
          </motion.div>

          {/* 2-Column Interactive Grid with Auto-Swapping Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hackathons.map((item, idx) => (
              <HackathonCard key={item.title} item={item} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hackathon;
