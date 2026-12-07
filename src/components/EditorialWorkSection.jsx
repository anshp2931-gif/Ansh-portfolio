import { motion } from 'framer-motion';
import { ExternalLink, Github, Youtube } from 'lucide-react';

const WorkCard = ({ item, index }) => {
    const title = item.title;
    const subtitle = item.subtitle || item.role || (item.tags ? item.tags.slice(0, 2).join(' · ') : '');
    const liveUrl = item.liveUrl || item.links?.live;
    const githubUrl = item.githubUrl || item.links?.github;
    const ytUrl = item.ytURL;
    const image = item.image || item.gallery?.[0] || item.icon;

    return (
        <motion.article
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: (index % 2) * 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="group"
        >
            {/* Image Box with Hover Details Overlay */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 border border-neutral-200 shadow-sm rounded-2xl">
                <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Hover Details Overlay */}
                <div className="absolute inset-0 bg-[#1E1B1A]/88 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
                                {item.date || item.year || 'Featured'}
                            </span>
                            {subtitle && (
                                <span className="text-xs italic text-neutral-400 truncate">
                                    {subtitle}
                                </span>
                            )}
                        </div>
                        <p className="text-sm text-neutral-200 leading-relaxed line-clamp-4">
                            {item.description}
                        </p>
                    </div>

                    <div>
                        {item.tags && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {item.tags.slice(0, 4).map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2.5 py-0.5 text-[11px] font-mono bg-white/10 text-neutral-200 border border-white/10"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="flex flex-wrap items-center gap-2.5">
                            {liveUrl && (
                                <a
                                    href={liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-white text-black hover:bg-amber-400 transition-colors"
                                >
                                    <span>Live</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            )}
                            {githubUrl && (
                                <a
                                    href={githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold border border-white/30 text-white hover:bg-white hover:text-black transition-colors"
                                >
                                    <Github className="w-3.5 h-3.5" />
                                    <span>Code</span>
                                </a>
                            )}
                            {ytUrl && (
                                <a
                                    href={ytUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold border border-white/30 text-white hover:bg-white hover:text-black transition-colors"
                                >
                                    <Youtube className="w-3.5 h-3.5" />
                                    <span>Demo</span>
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Caption Row below image matching reference */}
            <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3
                    className="text-sm sm:text-base font-bold uppercase tracking-wide text-[#1E1B1A]"
                    style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.04em' }}
                >
                    {title}
                </h3>
                {subtitle && (
                    <span className="text-xs sm:text-sm italic text-[#1E1B1A]/65 text-right shrink-0">
                        - {subtitle}
                    </span>
                )}
            </div>

            {/* Mobile quick links (visible only on touch/small screens where hover isn't used) */}
            <div className="mt-2 flex flex-wrap gap-3 md:hidden">
                {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#1E1B1A] underline">
                        Live ↗
                    </a>
                )}
                {githubUrl && (
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-[#1E1B1A]/75 underline">
                        GitHub ↗
                    </a>
                )}
                {ytUrl && (
                    <a href={ytUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-[#1E1B1A]/75 underline">
                        Demo ↗
                    </a>
                )}
            </div>
        </motion.article>
    );
};

const EditorialWorkSection = ({ id, heading, subtitle, items = [] }) => {
    const leftItems = items.filter((_, i) => i % 2 === 0);
    const rightItems = items.filter((_, i) => i % 2 === 1);

    return (
        <section id={id} className="py-24 px-5 sm:px-8 md:px-12 bg-white text-[#141414] border-t border-neutral-200">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
                {/* Left Column: Heading + Even-indexed items (0, 2, 4...) */}
                <div className="flex flex-col gap-12 md:gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5 }}
                        className="pt-2"
                    >
                        <h2
                            className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-[#141414] tracking-wide"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {heading}
                        </h2>
                        <p className="mt-2.5 text-sm sm:text-base text-neutral-600 max-w-sm leading-relaxed">
                            {subtitle}
                        </p>
                    </motion.div>

                    {leftItems.map((item, idx) => (
                        <WorkCard key={item.title} item={item} index={idx * 2} />
                    ))}
                </div>

                {/* Right Column: Starts at top with Odd-indexed items (1, 3, 5...) */}
                <div className="flex flex-col gap-12 md:gap-16">
                    {rightItems.map((item, idx) => (
                        <WorkCard key={item.title} item={item} index={idx * 2 + 1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EditorialWorkSection;
