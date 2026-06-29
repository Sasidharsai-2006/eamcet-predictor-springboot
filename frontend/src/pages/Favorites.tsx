import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import CollegeCard from '../components/CollegeCard';
import { Bookmark, ArrowRight } from 'lucide-react';

const Favorites: React.FC = () => {
  const { favorites } = useApp();

  if (favorites.length === 0) {
    return (
      <div className="py-16 px-4 text-center max-w-lg mx-auto space-y-6 animate-fade-in">
        <div className="p-4 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
          <Bookmark className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">No Saved Colleges</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light">
          Shortlist and save your preferred college options from the search directory or predicted results to access them easily later.
        </p>
        <Link
          to="/results"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/10 active:scale-95 transition-all"
        >
          <span>Explore College Options</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-sans flex items-center gap-2">
          <Bookmark className="h-7 w-7 text-rose-500" />
          <span>My Shortlisted Colleges</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-light mt-1">
          Keep track of your saved engineering college streams. Add them to compare side-by-side.
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((college) => (
          <CollegeCard key={college.sno} college={college} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
