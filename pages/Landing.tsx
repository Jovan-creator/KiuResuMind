import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, CheckCircle, UploadCloud, BarChart2, FileText, Search, Zap, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedCard from '../components/AnimatedCard';

const Landing: React.FC = () => {
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(heroTextRef.current, 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
    .fromTo(subTextRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(ctaRef.current,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
      "-=0.3"
    );

    return () => {
      tl.kill();
    };
  }, []);

  const exampleCards = [
    { 
       name: "Kkula Prisca Angella", 
       role: "Frontend Dev", 
       score: 88, 
       issues: 19, 
       color: "text-brand-blue", 
       ringColor: "border-brand-blue",
       bgGradient: "from-brand-blue/20 to-brand-blue/5"
    },
    { 
       name: "Nagami Christabel", 
       role: "Backend Developer", 
       score: 75, 
       issues: 40, 
       color: "text-red-500", 
       ringColor: "border-red-400",
       bgGradient: "from-red-400/20 to-red-400/5"
    },
    { 
       name: "Bulenzi Jonathan", 
       role: "Data Detective", 
       score: 68, 
       issues: 27, 
       color: "text-purple-500", 
       ringColor: "border-purple-400",
       bgGradient: "from-purple-400/20 to-purple-400/5"
    },
  ];

  return (
    <div className="min-h-screen pt-20 relative overflow-hidden">
      
      {/* --- Ambient Background Effects --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Top Glow */}
         <div className="absolute top-0 left-1/4 w-[1000px] h-[800px] bg-white/40 dark:bg-brand-blue/10 rounded-full blur-[100px] mix-blend-overlay dark:mix-blend-screen" />
      </div>

      {/* --- Hero Section --- */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text Content */}
        <div className="text-center lg:text-left relative">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/60 dark:bg-slate-800/60 border border-white/50 dark:border-slate-700 text-brand-blue text-sm font-semibold backdrop-blur-md shadow-sm"
          >
            <Zap className="w-3 h-3 fill-current animate-pulse" /> 
            <span>Powered by Ai The first Of Its Kind</span>
          </motion.div>
          
          <h1 ref={heroTextRef} className="text-6xl md:text-8xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]">
            Resume <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-purple to-brand-pink animate-gradient-x">
              Intelligence.
            </span>
          </h1>
          
          <p ref={subTextRef} className="mt-4 text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-12 leading-relaxed">
            Stop guessing. Our AI scans your profile against job descriptions to give you a real ATS score, keyword gaps, and instant rewrites.
          </p>
          
          <div ref={ctaRef} className="flex flex-col sm:flex-row justify-center lg:justify-start gap-6">
            <Link to="/upload" className="relative group inline-flex h-16 items-center justify-center overflow-hidden rounded-full bg-slate-900 dark:bg-white px-10 font-bold text-white dark:text-slate-900 transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none">
              <span className="mr-3 text-lg">Analyze Resume</span>
              <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right: 3D Resume Visual */}
        <div className="relative hidden lg:block perspective-1000">
          <motion.div 
            initial={{ rotateY: -25, rotateX: 10, opacity: 0, scale: 0.8 }}
            animate={{ rotateY: -15, rotateX: 5, opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative mx-auto w-[420px] h-[580px] glass-card rounded-2xl shadow-2xl overflow-hidden transform-style-3d border-t border-l border-white/80 dark:border-white/10"
          >
             {/* Header of Resume */}
             <div className="h-32 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 p-6 relative overflow-hidden border-b border-slate-100 dark:border-slate-700">
                <div className="flex gap-4 items-center relative z-10">
                   <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-blue to-brand-purple shadow-md"></div>
                   <div className="space-y-2">
                      <div className="w-32 h-4 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                      <div className="w-20 h-2 bg-slate-100 dark:bg-slate-600 rounded-full"></div>
                   </div>
                </div>
                <div className="absolute right-0 top-0 w-32 h-32 bg-brand-pink/10 rounded-full blur-2xl"></div>
             </div>

             {/* Body of Resume */}
             <div className="p-8 space-y-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm h-full">
                <div className="space-y-3">
                   <div className="w-24 h-3 bg-brand-blue/20 rounded-full"></div>
                   <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                   <div className="w-5/6 h-2 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-8">
                   <div className="h-20 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm"></div>
                   <div className="h-20 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm"></div>
                </div>
                <div className="space-y-3 mt-4">
                   <div className="w-24 h-3 bg-brand-blue/20 rounded-full"></div>
                   <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                   <div className="w-3/4 h-2 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                </div>
             </div>

             {/* Scanning Effect */}
             <motion.div 
                animate={{ top: ['0%', '150%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 0.5 }}
                className="absolute left-0 right-0 h-2 bg-brand-blue/50 shadow-[0_0_30px_rgba(99,102,241,0.6)] z-20 blur-[1px]"
             />
          </motion.div>

          {/* Floating Badges */}
          <motion.div 
             animate={{ y: [0, -15, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -right-8 top-32 glass-panel bg-white/80 dark:bg-slate-800/90 p-4 rounded-xl shadow-lg flex items-center gap-4 z-30 border-l-4 border-l-green-500"
          >
             <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
             </div>
             <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">ATS Score</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">92<span className="text-sm text-slate-400">/100</span></p>
             </div>
          </motion.div>

          <motion.div 
             animate={{ y: [0, 15, 0] }}
             transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             className="absolute -left-12 bottom-40 glass-panel bg-white/80 dark:bg-slate-800/90 p-4 rounded-xl shadow-lg flex items-center gap-4 z-30 border-l-4 border-l-brand-blue"
          >
             <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                <Search className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
             </div>
             <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Keywords</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">Matched</p>
             </div>
          </motion.div>
        </div>
      </section>

      {/* --- Track Applications Section (Reference Image Replica) --- */}
      <section className="py-24 relative">
         <div className="absolute inset-0 bg-white/30 dark:bg-slate-900/30 skew-y-3 transform origin-top-left -z-10 backdrop-blur-sm"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-brand-purple font-semibold tracking-wider uppercase text-sm">Dashboard Preview</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mt-3 mb-6">Track Your Applications</h2>
              <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                Review your submissions and get AI-powered feedback instantly in a beautiful dashboard.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {exampleCards.map((card, idx) => (
                 <motion.div
                   key={idx}
                   initial={{ opacity: 0, y: 50 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: idx * 0.15, duration: 0.6 }}
                   whileHover={{ y: -10, transition: { duration: 0.3 } }}
                   className="glass-card rounded-3xl p-6 relative overflow-hidden group bg-white dark:bg-slate-800 border border-white/60 dark:border-slate-700 shadow-xl"
                 >
                    {/* Card Header */}
                    <div className="flex justify-between items-start mb-6 z-10 relative">
                       <div>
                          <h3 className="text-xl font-bold text-slate-800 dark:text-white">{card.name}</h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">{card.role}</p>
                       </div>
                       
                       {/* Circular Score */}
                       <div className={`relative w-20 h-20 rounded-full border-[6px] ${card.ringColor} bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center shadow-inner`}>
                          <span className={`text-2xl font-bold ${card.color}`}>{card.score}</span>
                          <span className="text-[10px] text-slate-400 -mt-1">/100</span>
                       </div>
                    </div>

                    {/* Resume Mini-Preview */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 h-56 relative overflow-hidden transform transition-transform duration-500 group-hover:scale-105 group-hover:shadow-md border border-slate-100 dark:border-slate-700">
                       <div className="opacity-80">
                          <div className="flex gap-3 mb-4">
                             <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                             <div className="space-y-2 pt-1">
                                <div className="h-3 w-24 bg-slate-300 dark:bg-slate-600 rounded"></div>
                                <div className="h-2 w-16 bg-slate-200 dark:bg-slate-700 rounded"></div>
                             </div>
                          </div>
                          <div className="space-y-2">
                             <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
                             <div className="h-2 w-5/6 bg-slate-200 dark:bg-slate-700 rounded"></div>
                             <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
                          </div>
                          <div className="mt-6 grid grid-cols-2 gap-3">
                             <div className="h-20 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                             <div className="h-20 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                          </div>
                       </div>
                       {/* Gradient Overlay */}
                       <div className="absolute inset-0 bg-gradient-to-t from-white/80 dark:from-slate-800/80 to-transparent pointer-events-none"></div>
                    </div>

                    {/* Bottom Info */}
                    <div className="flex justify-between items-center mt-6">
                       <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-700/50 rounded-full border border-slate-200 dark:border-slate-600">
                          <AlertCircle className="w-4 h-4 text-slate-400" />
                          <span className="text-xs text-slate-500 dark:text-slate-300 font-medium">{card.issues} Issues Found</span>
                       </div>
                       <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                    </div>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* --- Features Grid --- */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <AnimatedCard delay={0.1} className="bg-white/60 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-500">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center mb-6 shadow-lg shadow-brand-blue/20">
                <UploadCloud className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">Smart Parsing</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">Drag & drop PDF or DOCX files. Our AI extracts experience, skills, and education instantly with 99% accuracy.</p>
            </AnimatedCard>

            <AnimatedCard delay={0.3} className="bg-white/60 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-500">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-purple to-pink-500 flex items-center justify-center mb-6 shadow-lg shadow-brand-purple/20">
                <BarChart2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">ATS Scoring</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">See exactly how algorithms view your profile with a precise match score against any job description.</p>
            </AnimatedCard>

            <AnimatedCard delay={0.5} className="bg-white/60 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-500">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">AI Rewrites</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">One-click improvements for your summary and bullet points to increase impact using generative AI.</p>
            </AnimatedCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;