import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, FileText, ArrowRight, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';

const Upload: React.FC = () => {
  const navigate = useNavigate();
  const { setResumeFile, setResumeText, jobDescription, setJobDescription } = useApp();
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (file.type !== 'application/pdf' && file.type !== 'text/plain') {
      setError("Please upload a PDF or TXT file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      setError("File size too large (Max 5MB).");
      return;
    }

    setError(null);
    setFileName(file.name);
    setResumeFile(file);
    
    // For preview purposes if text
    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) setResumeText(e.target.result as string);
      };
      reader.readAsText(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleAnalyze = () => {
    if (!fileName || !jobDescription.trim()) {
      setError("Please upload a resume and provide a job description.");
      return;
    }
    navigate('/analysis');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Upload Your Résumé</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">We'll compare it against your target job description.</p>
      </div>

      <div className="grid gap-8">
        {/* Upload Area */}
        <div 
          className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all duration-300 ${
            dragActive 
              ? 'border-brand-blue bg-brand-blue/5 dark:bg-brand-blue/10 scale-[1.02]' 
              : 'border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 hover:border-brand-blue/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleChange}
            accept=".pdf,.txt"
          />
          
          <div className="flex flex-col items-center justify-center gap-4 pointer-events-none">
            {fileName ? (
              <>
                <div className="h-16 w-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <FileText className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-lg font-medium text-slate-800 dark:text-white">{fileName}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Ready to analyze</p>
                </div>
              </>
            ) : (
              <>
                <div className="h-16 w-16 bg-brand-blue/10 dark:bg-brand-blue/20 rounded-full flex items-center justify-center">
                  <UploadIcon className="w-8 h-8 text-brand-blue" />
                </div>
                <div>
                  <p className="text-lg font-medium text-slate-800 dark:text-white">Drag & drop your résumé here</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">or click to browse (PDF or TXT)</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Job Description */}
        <div className="glass-card bg-white/70 dark:bg-slate-800/70 p-6 rounded-3xl border border-white/50 dark:border-slate-700 shadow-sm">
          <label htmlFor="jd" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Paste Job Description
          </label>
          <textarea
            id="jd"
            rows={6}
            className="w-full bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all resize-none outline-none"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-100 dark:border-red-800">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        <button
          onClick={handleAnalyze}
          className="w-full py-4 bg-gradient-to-r from-brand-blue to-brand-purple text-white rounded-xl font-bold text-lg transition-all hover:scale-[1.01] flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-blue/20"
        >
          Start Analysis <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};

export default Upload;