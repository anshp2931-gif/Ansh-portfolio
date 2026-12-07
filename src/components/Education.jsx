import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../config/seoConfig';


const Education = () => {
    return (
        <section id="education" className="py-24 px-4 md:px-8 relative overflow-hidden bg-[#0a0a0a] text-white border-t border-white/10">
            <Helmet>
                <title>{seoConfig.education.title}</title>
                <meta name="description" content={seoConfig.education.description} />
            </Helmet>

            {/* Background Element */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[4rem] xs:text-[6rem] md:text-[18rem] font-black text-white/[0.03] select-none pointer-events-none uppercase tracking-tighter">
                ANSH
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* ── Section Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    className="flex flex-col items-center justify-center mb-20 text-center"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className="w-12 h-[2px] bg-white/30" />
                        <span className="text-sm text-neutral-400 font-bold uppercase tracking-[0.3em]">
                            My Path
                        </span>
                        <span className="w-12 h-[2px] bg-white/30" />
                    </div>
                    
                    <h2 className="text-2xl xs:text-3xl sm:text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase mb-6 flex items-center gap-4 justify-center">
                        <span className="p-3 bg-white/10 border border-white/15 rounded-2xl hidden md:flex shadow-sm">
                            <GraduationCap className="w-12 h-12 text-white" />
                        </span>
                        Academic Journey
                    </h2>
                </motion.div>

                {/* ── Timeline Track ── */}
                <div className="relative md:ml-20 pl-10 md:pl-20 space-y-16">
                    {/* Timeline Line */}
                    <div className="absolute left-[9px] md:left-[15px] top-4 bottom-4 w-[2px] bg-white/10">
                        <motion.div
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            className="w-full h-full bg-gradient-to-b from-white via-neutral-400 to-transparent origin-top"
                        />
                    </div>

                    {[
                        {
                            title: 'B.Tech (BE) in Computer Science',
                            institution: 'Coding Gita x SU',
                            period: '2025 - 2029',
                            desc: 'Focusing on advanced data structures, cloud computing, and full-stack architecture.',
                            status: 'Current'
                        },
                        {
                            title: 'Higher Secondary Education (12th)',
                            institution: 'AB School',
                            period: '2023 - 2025',
                            desc: 'Excelled in Physics, Chemistry, and Mathematics with a 90%+ focus.',
                            status: 'Completed'
                        },
                        {
                            title: 'Secondary Education (10th)',
                            institution: 'SIGV',
                            period: '2018 to 2022',
                            desc: 'Foundation in core sciences and mathematics, passed with distinction.',
                            status: 'Completed'
                        }
                    ].map((edu, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="relative group"
                        >
                            {/* Pulse Dot */}
                            <div className="absolute -left-[38px] md:-left-[71px] top-4 md:top-6 w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#0a0a0a] border-2 border-white group-hover:scale-150 transition-transform z-10 shadow-sm flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-white" />
                            </div>

                            <div className="p-6 xs:p-8 md:p-12 bg-[#141414] rounded-[2rem] border border-white/10 group-hover:border-white/30 transition-all relative overflow-hidden shadow-lg">
                                <div className="absolute top-0 right-0 p-6 md:p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                                    <GraduationCap className="w-24 h-24 md:w-40 md:h-40 text-white" />
                                </div>

                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 relative z-10">
                                    <div>
                                        <h3 className="font-black text-xl xs:text-2xl md:text-3xl text-white tracking-tight uppercase">{edu.title}</h3>
                                        <p className="text-neutral-400 text-xs xs:text-sm md:text-base font-bold tracking-[0.2em] mt-2 uppercase">{edu.institution}</p>
                                    </div>
                                    {edu.status && (
                                        <span
                                            className="shrink-0 text-[10px] md:text-xs px-4 py-2 bg-white text-[#141414] rounded-full font-bold uppercase tracking-widest"
                                        >
                                            {edu.status}
                                        </span>
                                    )}
                                </div>
                                <p className="text-neutral-400 text-[10px] xs:text-xs md:text-sm mb-6 font-mono font-bold uppercase tracking-widest flex items-center gap-2">
                                    <span className="w-8 h-[1px] bg-white/30" />
                                    {edu.period}
                                </p>
                                <p className="text-neutral-300 text-sm xs:text-base md:text-lg leading-relaxed max-w-3xl">{edu.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
