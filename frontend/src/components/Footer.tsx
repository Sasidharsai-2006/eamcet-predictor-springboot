import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-950/40 backdrop-blur-sm py-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-4 w-4 text-brand-500" />
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              EAMCET College Predictor
            </span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for AP Counselling Candidates &copy; {new Date().getFullYear()}
          </p>
          <div className="flex gap-4 text-xs text-slate-400 dark:text-slate-500">
            <a href="#" className="hover:text-brand-500 transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-brand-500 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
