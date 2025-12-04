import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ArrowRight, XCircle, Layout, BookOpen, PenTool, Sparkles, AlertCircle } from 'lucide-react';
import AnimatedCard from '../components/AnimatedCard';

const Results: React.FC = () => {
  const { analysis, theme } = useApp();
  const navigate = useNavigate();

  if (!analysis) {
    React.useEffect(() => { navigate('/upload'); }, [navigate]);
    return null;
  }

  // Derived scores for visualization
  const structureScore = Math.min(100, Math.max(40, analysis.atsScore + 5));
  const contentScore = Math.min(100, Math.max(30, analysis.matchScore - 5));
  
  const matchData = [
    { name: 'Match', value: analysis.matchScore },
    { name: 'Gap', value: 100 - analysis.matchScore },
  ];
  
  // Dynamic Chart Colors based on Theme
  const COLORS = theme === 'dark' 
    ? ['#6366f1', '#334155'] // Indigo & Slate-700
    : ['#6366f1', '#e2e8f0']; // Indigo & Slate-200

  // Helper Component for Feedback Rows
  const FeedbackRow = ({ type, text }: { type: 'success' | 'warning' | 'error'; text: string }) => (
    <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-100 dark:border-slate-700 last:border-0">
      <div className={`mt-1 p-1.5 rounded-full ${
        type === 'success' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 
        type === 'warning' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-500 dark:text-orange-400' : 
        'bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400'
      }`}>
         {type === 'success' && <CheckCircle2 className="w-4 h-4" />}
         {type === 'warning' && <AlertTriangle className="w-4 h-4" />}
         {type === 'error' && <XCircle className="w-4 h-4" />}
      </div>
      <div>
        <h4 className={`text-sm font-bold mb-1 ${
          type === 'success' ? 'text-green-700 dark:text-green-400' : 
          type === 'warning' ? 'text-orange-600 dark:text-orange-400' : 
          'text-red-600 dark:text-red-400'
        }`}>
          {type === 'success' ? 'Strong Match' : type === 'warning' ? 'Optimization Needed' : 'Critical Missing Element'}
        </h4>
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
               <span className="px-3 py-1 bg-white dark:bg-slate-800 border border-brand-blue/30 rounded-full text-brand-blue text-xs font-bold uppercase tracking-wider shadow-sm">Analysis Complete</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-800 dark:text-white">Resume Review</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
              Analysis for role: <span className="text-brand-blue font-semibold border-b border-brand-blue/30 pb-0.5">{analysis.jobTitleDetected || "Target Position"}</span>
            </p>
          </div>
          
          <button 
             onClick={() => navigate('/rewrite')}
             className="group relative flex items-center gap-3 bg-brand-dark dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Sparkles className="w-5 h-5 relative z-10" />
            <span className="relative z-10">AI Rewrite Assistant</span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* LEFT COLUMN - MAIN STATS (Span 4) */}
           <div className="lg:col-span-4 space-y-6">
              
              {/* Score Card */}
              <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="glass-card bg-white/70 dark:bg-slate-800/70 rounded-3xl p-8 relative overflow-hidden shadow-xl border border-white/60 dark:border-slate-700"
              >
                 <div className="absolute top-0 right-0 p-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                 </div>
                 
                 <div className="flex flex-col items-center justify-center py-6">
                    <div className="relative w-56 h-56">
                       {/* Glowing Background behind chart */}
                       <div className="absolute inset-4 bg-brand-blue/10 dark:bg-brand-blue/5 rounded-full blur-2xl"></div>
                       <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                             <Pie
                                data={matchData}
                                cx="50%"
                                cy="50%"
                                innerRadius={80}
                                outerRadius={100}
                                startAngle={90}
                                endAngle={-270}
                                dataKey="value"
                                stroke="none"
                                cornerRadius={12}
                                paddingAngle={5}
                             >
                                {matchData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                             </Pie>
                          </PieChart>
                       </ResponsiveContainer>
                       <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <span className="text-6xl font-extrabold text-slate-800 dark:text-white tracking-tighter">{analysis.matchScore}</span>
                          <span className="text-sm font-medium text-slate-400 uppercase tracking-widest mt-1">/ 100 Score</span>
                       </div>
                    </div>
                 </div>

                 <div className="text-center mt-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Overall Match</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed px-4">
                       Based on keywords, experience, and format compatibility with the job description.
                    </p>
                 </div>
              </motion.div>

              {/* Sub Scores */}
              <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
                 className="glass-card bg-white/50 dark:bg-slate-800/50 rounded-2xl p-6 space-y-6 border border-white/60 dark:border-slate-700 shadow-lg"
              >
                 <h3 className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider mb-4">Category Breakdown</h3>
                 
                 {/* Tone */}
                 <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                       <span className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><PenTool className="w-4 h-4 text-brand-blue"/> Tone & Style</span>
                       <span className="font-bold text-brand-blue">{analysis.atsScore}/100</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: `${analysis.atsScore}%` }} transition={{ duration: 1, delay: 0.3 }} className="h-full bg-brand-blue rounded-full shadow-sm" />
                    </div>
                 </div>

                 {/* Structure */}
                 <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                       <span className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><Layout className="w-4 h-4 text-brand-cyan"/> Structure</span>
                       <span className="font-bold text-brand-cyan">{structureScore}/100</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: `${structureScore}%` }} transition={{ duration: 1, delay: 0.4 }} className="h-full bg-brand-cyan rounded-full shadow-sm" />
                    </div>
                 </div>

                 {/* Content */}
                 <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                       <span className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><BookOpen className="w-4 h-4 text-brand-purple"/> Content Impact</span>
                       <span className="font-bold text-brand-purple">{contentScore}/100</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: `${contentScore}%` }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-brand-purple rounded-full shadow-sm" />
                    </div>
                 </div>
              </motion.div>
           </div>

           {/* RIGHT COLUMN - DETAILED FEEDBACK (Span 8) */}
           <div className="lg:col-span-8 space-y-8">
              
              {/* Skills Section */}
              <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.3 }}
                 className="glass-card bg-white/70 dark:bg-slate-800/70 rounded-2xl p-8 border border-white/60 dark:border-slate-700 shadow-xl"
              >
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                       <Sparkles className="w-5 h-5 text-yellow-500" /> Key Skills Analysis
                    </h3>
                 </div>

                 <div className="grid md:grid-cols-2 gap-8">
                    <div>
                       <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" /> Matched Keywords
                       </h4>
                       <div className="flex flex-wrap gap-2">
                          {analysis.skillsFound.map((skill, i) => (
                             <span key={i} className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 rounded-lg text-sm font-medium shadow-sm">
                                {skill}
                             </span>
                          ))}
                       </div>
                    </div>

                    <div>
                       <h4 className="text-sm font-semibold text-red-500 dark:text-red-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" /> Missing Keywords
                       </h4>
                       {analysis.missingSkills.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                             {analysis.missingSkills.map((skill, i) => (
                                <span key={i} className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-300 rounded-lg text-sm font-medium dashed border-dashed shadow-sm">
                                   {skill}
                                </span>
                             ))}
                          </div>
                       ) : (
                          <p className="text-slate-400 text-sm">No critical skills missing!</p>
                       )}
                    </div>
                 </div>
              </motion.div>

              {/* Detailed Feedback List */}
              <div className="grid md:grid-cols-2 gap-8">
                 {/* Strengths */}
                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card bg-white/60 dark:bg-slate-800/60 rounded-2xl p-6 border border-white/60 dark:border-slate-700 shadow-lg"
                 >
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-4">Strengths</h3>
                    <div className="space-y-2">
                       {analysis.strengths.map((item, i) => (
                          <FeedbackRow key={i} type="success" text={item} />
                       ))}
                       {analysis.strengths.length === 0 && <p className="text-slate-400 italic">Analysis in progress...</p>}
                    </div>
                 </motion.div>

                 {/* Improvements */}
                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card bg-white/60 dark:bg-slate-800/60 rounded-2xl p-6 border border-white/60 dark:border-slate-700 shadow-lg"
                 >
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-4">Recommended Improvements</h3>
                    <div className="space-y-2">
                       {analysis.weaknesses.map((item, i) => (
                          <FeedbackRow key={i} type="warning" text={item} />
                       ))}
                       {analysis.weaknesses.length === 0 && <p className="text-slate-400 italic">No major issues found.</p>}
                    </div>
                 </motion.div>
              </div>

           </div>
        </div>
      </div>
    </div>
  );
};

export default Results;