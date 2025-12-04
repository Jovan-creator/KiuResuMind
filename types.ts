export interface AnalysisResult {
  matchScore: number;
  atsScore: number;
  summary: string;
  skillsFound: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  keywords: string[];
  jobTitleDetected: string;
}

export interface AppState {
  resumeFile: File | null;
  resumeText: string; // Fallback or extracted text
  jobDescription: string;
  analysis: AnalysisResult | null;
  isAnalyzing: boolean;
  theme: 'light' | 'dark';
  setResumeFile: (file: File | null) => void;
  setResumeText: (text: string) => void;
  setJobDescription: (text: string) => void;
  setAnalysis: (data: AnalysisResult | null) => void;
  setIsAnalyzing: (status: boolean) => void;
  toggleTheme: () => void;
}

export enum PageState {
  LANDING,
  UPLOAD,
  ANALYSIS,
  RESULTS,
  REWRITE
}