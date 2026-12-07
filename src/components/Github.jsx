import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../config/seoConfig';
import { Github as GitIcon, ExternalLink, Star, GitFork, BookOpen, Activity, Terminal, GitCommit, GitPullRequest, Code2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import profileImg from '../assets/ansh.png';

const Github = () => {
    const [userData, setUserData] = useState(null);
    const [repoData, setRepoData] = useState(null);
    const [prCount, setPrCount] = useState('15+');
    const [issueCount, setIssueCount] = useState('2+');
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        // Defer all network requests until the section scrolls into view.
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries[0].isIntersecting) return;
                observer.disconnect();

                fetch('https://api.github.com/users/anshp2931-gif')
                    .then(res => res.json())
                    .then(data => setUserData(data))
                    .catch(err => console.error(err));
                    
                fetch('https://api.github.com/users/anshp2931-gif/repos?sort=updated&per_page=100')
                    .then(res => res.json())
                    .then(data => { if (Array.isArray(data)) setRepoData(data); })
                    .catch(err => console.error(err));

                fetch('https://api.github.com/search/issues?q=author:anshp2931-gif+type:pr')
                    .then(res => res.json())
                    .then(data => { if (data.total_count !== undefined) setPrCount(data.total_count); })
                    .catch(err => console.error(err));

                fetch('https://api.github.com/search/issues?q=author:anshp2931-gif+type:issue')
                    .then(res => res.json())
                    .then(data => { if (data.total_count !== undefined) setIssueCount(data.total_count); })
                    .catch(err => console.error(err));
            },
            { rootMargin: '200px' }
        );
        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section id="github" ref={sectionRef} className="py-24 px-4 md:px-8 relative overflow-hidden bg-[#f4f4f5] text-[#141414] border-t border-neutral-200">
            <Helmet>
                <title>{seoConfig.github.title}</title>
                <meta name="description" content={seoConfig.github.description} />
            </Helmet>

            <div className="absolute top-20 right-0 text-[10rem] md:text-[18rem] font-black text-black/[0.03] select-none pointer-events-none uppercase tracking-tighter">
                API
            </div>
            
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center justify-center mb-16 text-center"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className="w-12 h-[2px] bg-neutral-400" />
                        <span className="text-sm text-neutral-600 font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                            <Terminal className="w-4 h-4" /> Open Source
                        </span>
                        <span className="w-12 h-[2px] bg-neutral-400" />
                    </div>
                    
                    <h2 className="text-2xl xs:text-3xl sm:text-5xl md:text-7xl font-black text-[#141414] italic tracking-tighter uppercase mb-6 flex items-center gap-4 justify-center">
                        <span className="p-3 bg-white border border-neutral-200 rounded-2xl shadow-sm hidden md:flex">
                            <GitIcon className="w-12 h-12 text-[#141414]" />
                        </span>
                        GitHub Matrix
                    </h2>
                </motion.div>

                {/* NATIVE REACT BENTO GRID FOR GITHUB */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
                    
                    {/* Live Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                        className="lg:col-span-1 lg:row-span-2 bg-white rounded-[2rem] border border-neutral-200 shadow-sm hover:shadow-md overflow-hidden relative group transition-all"
                    >
                        <div className="p-8 h-full flex flex-col items-center justify-center relative z-10">
                            
                            <div className="relative mb-8 group-hover:scale-105 transition-transform duration-500">
                                <img src={profileImg} alt="Ansh Patel" width="160" height="160" className="w-40 h-40 rounded-full border-4 border-neutral-200 shadow-lg relative z-10 object-cover" />
                            </div>
                            
                            <h3 className="text-3xl font-black text-[#141414] tracking-tight mb-2 text-center">
                                {userData?.name || 'Ansh Patel'}
                            </h3>
                            <a 
                                href="https://github.com/anshp2931-gif" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-neutral-600 text-sm font-bold uppercase tracking-widest flex items-center gap-2 hover:text-[#141414] transition-colors mb-8"
                            >
                                @anshp2931-gif <ExternalLink className="w-3 h-3" />
                            </a>

                            <div className="grid grid-cols-2 gap-4 w-full mt-auto">
                                <div className="p-4 rounded-2xl bg-neutral-100 border border-neutral-200 flex flex-col items-center justify-center">
                                    <BookOpen className="w-5 h-5 text-[#141414] mb-2" />
                                    <span className="text-2xl font-black text-[#141414]">{userData?.public_repos || '54'}</span>
                                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Repos</span>
                                </div>
                                <div className="p-4 rounded-2xl bg-neutral-100 border border-neutral-200 flex flex-col items-center justify-center">
                                    <Activity className="w-5 h-5 text-[#141414] mb-2" />
                                    <span className="text-2xl font-black text-[#141414]">{userData?.followers || '0'}</span>
                                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Followers</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Custom Native Top Languages Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.01 }}
                        className="lg:col-span-2 bg-white rounded-[2rem] border border-neutral-200 shadow-sm hover:shadow-md overflow-hidden relative group transition-all"
                    >
                        <div className="p-8 h-full flex flex-col md:flex-row items-center justify-between relative z-10 overflow-hidden">
                            <Code2 className="absolute -right-10 -top-10 w-64 h-64 text-black/[0.03] -rotate-12 pointer-events-none" />
                            
                            <div className="w-full md:w-5/12 mb-8 md:mb-0 text-center md:text-left z-10">
                                <h4 className="text-2xl font-black text-[#141414] mb-2 flex items-center justify-center md:justify-start gap-3">
                                    <Terminal className="text-[#141414] w-6 h-6" />
                                    Top Languages
                                </h4>
                                <p className="text-neutral-600 text-sm leading-relaxed">
                                    A breakdown of my most utilized programming languages across publicly deployed open-source repositories.
                                </p>
                            </div>
                            
                            <div className="w-full md:w-6/12 flex flex-col justify-center z-10 space-y-5">
                                <div className="w-full">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-[#141414] font-bold flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-[#141414]" /> JavaScript
                                        </span>
                                        <span className="text-neutral-600 font-mono">59%</span>
                                    </div>
                                    <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: '59%' }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }} className="h-full bg-[#141414] rounded-full" />
                                    </div>
                                </div>
                                <div className="w-full">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-[#141414] font-bold flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-neutral-500" /> HTML/CSS
                                        </span>
                                        <span className="text-neutral-600 font-mono">25%</span>
                                    </div>
                                    <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: '25%' }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }} className="h-full bg-neutral-500 rounded-full" />
                                    </div>
                                </div>
                                <div className="w-full">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-[#141414] font-bold flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-neutral-400" /> React / Other
                                        </span>
                                        <span className="text-neutral-600 font-mono">16%</span>
                                    </div>
                                    <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: '16%' }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }} className="h-full bg-neutral-400 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Custom Native Overall Stats Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.01 }}
                        className="lg:col-span-2 bg-white rounded-[2rem] border border-neutral-200 shadow-sm hover:shadow-md overflow-hidden relative group transition-all"
                    >
                        <div className="p-8 h-full flex flex-col md:flex-row-reverse items-center justify-between relative z-10 overflow-hidden">
                            <Star className="absolute -left-10 -bottom-10 w-64 h-64 text-black/[0.03] rotate-12 pointer-events-none" />
                            
                            <div className="w-full md:w-5/12 mb-8 md:mb-0 text-center md:text-right z-10">
                                <h4 className="text-2xl font-black text-[#141414] mb-2 flex items-center justify-center md:justify-end gap-3">
                                    Total Metrics
                                    <Activity className="text-[#141414] w-6 h-6" />
                                </h4>
                                <p className="text-neutral-600 text-sm leading-relaxed">
                                    Aggregate calculations covering public activity, total commits, and repository impact across my open-source infrastructure.
                                </p>
                            </div>

                            <div className="w-full md:w-6/12 grid grid-cols-2 gap-4 z-10">
                                <div className="p-5 bg-neutral-100 rounded-2xl border border-neutral-200 flex flex-col items-center justify-center">
                                    <GitCommit className="w-6 h-6 text-[#141414] mb-3" />
                                    <span className="text-3xl font-black text-[#141414] mb-1">200+</span>
                                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Commits</span>
                                </div>
                                <div className="p-5 bg-neutral-100 rounded-2xl border border-neutral-200 flex flex-col items-center justify-center">
                                    <GitPullRequest className="w-6 h-6 text-[#141414] mb-3" />
                                    <span className="text-3xl font-black text-[#141414] mb-1">{prCount}</span>
                                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Total PRs</span>
                                </div>
                                <div className="p-5 bg-neutral-100 rounded-2xl border border-neutral-200 flex flex-col items-center justify-center">
                                    <Terminal className="w-6 h-6 text-[#141414] mb-3" />
                                    <span className="text-3xl font-black text-[#141414] mb-1">{issueCount}</span>
                                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Issues Opened</span>
                                </div>
                                <div className="p-5 bg-neutral-100 rounded-2xl border border-neutral-200 flex flex-col items-center justify-center">
                                    <BookOpen className="w-6 h-6 text-[#141414] mb-3" />
                                    <span className="text-3xl font-black text-[#141414] mb-1">{userData?.public_repos || '54'}</span>
                                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Repositories</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-14 flex justify-center"
                >
                    <a 
                        href="https://github.com/anshp2931-gif" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 px-10 py-5 bg-[#141414] text-white rounded-full font-bold uppercase tracking-widest transition-all hover:scale-105 shadow-md hover:bg-neutral-800"
                    >
                        <GitIcon className="w-6 h-6" />
                        Explore My Repositories
                        <ExternalLink className="w-5 h-5 ml-2 opacity-70 group-hover:opacity-100 transition-opacity" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Github;
