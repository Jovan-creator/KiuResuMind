import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} NexResume AI. Powered by Google Gemini 2.5 Flash.
        </p>
      </div>
    </footer>
  );
};

export default Footer;