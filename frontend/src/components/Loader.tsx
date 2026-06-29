import React from 'react';

interface LoaderProps {
  message?: string;
}

const Loader: React.FC<LoaderProps> = ({ message = 'Analyzing EAMCET cutoff data...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="relative flex items-center justify-center">
        {/* Outer glowing ring */}
        <div className="absolute w-16 h-16 rounded-full border-4 border-slate-200/50 dark:border-slate-800/50"></div>
        {/* Spinning gradient ring */}
        <div className="w-16 h-16 rounded-full border-4 border-t-brand-500 border-r-indigo-500 border-b-transparent border-l-transparent animate-spin"></div>
        {/* Inner glowing dot */}
        <div className="absolute w-3 h-3 bg-gradient-to-tr from-brand-500 to-indigo-500 rounded-full animate-ping"></div>
      </div>
      <p className="mt-6 text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-wide animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default Loader;
