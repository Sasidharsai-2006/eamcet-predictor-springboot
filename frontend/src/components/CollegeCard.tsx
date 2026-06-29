import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { CollegeDTO, PredictionResponse } from '../services/api';
import { Heart, GitCompare, Landmark, MapPin, Calendar, IndianRupee } from 'lucide-react';

interface CollegeCardProps {
  college: CollegeDTO | PredictionResponse;
  isPrediction?: boolean;
}

const CollegeCard: React.FC<CollegeCardProps> = ({ college, isPrediction = false }) => {
  const {
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    addToCompare,
    removeFromCompare,
    isComparing,
  } = useApp();

  const sno = college.sno;
  const favorite = isFavorite(sno);
  const comparing = isComparing(sno);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Cast college to CollegeDTO to be safe
    const simpleCollege: CollegeDTO = {
      sno: college.sno,
      instCode: college.instCode,
      institutionName: college.institutionName,
      branchCode: college.branchCode,
      type: college.type,
      dist: college.dist,
      place: college.place,
      coed: college.coed,
      affl: college.affl,
      estd: college.estd,
      collFee: college.collFee,
    };
    if (favorite) {
      removeFromFavorites(sno);
    } else {
      addToFavorites(simpleCollege);
    }
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const simpleCollege: CollegeDTO = {
      sno: college.sno,
      instCode: college.instCode,
      institutionName: college.institutionName,
      branchCode: college.branchCode,
      type: college.type,
      dist: college.dist,
      place: college.place,
      coed: college.coed,
      affl: college.affl,
      estd: college.estd,
      collFee: college.collFee,
    };
    if (comparing) {
      removeFromCompare(sno);
    } else {
      addToCompare(simpleCollege);
    }
  };

  // Safe cast for cutoff rank
  const cutoffRank = isPrediction ? (college as PredictionResponse).cutoffRank : null;

  return (
    <div className="glass-card flex flex-col h-full group overflow-hidden relative">
      {/* Background visual element */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-500/5 to-indigo-500/5 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-300"></div>

      {/* Card Header */}
      <div className="p-5 flex-grow">
        <div className="flex items-start justify-between gap-2">
          {/* Branch badge */}
          <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400 uppercase tracking-wide">
            {college.branchCode}
          </span>
          
          {/* Action buttons */}
          <div className="flex items-center space-x-1.5">
            <button
              onClick={handleCompareClick}
              className={`p-2 rounded-xl border transition-all duration-200 ${
                comparing
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-400'
                  : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              title={comparing ? 'Remove from compare' : 'Add to compare'}
            >
              <GitCompare className="h-4 w-4" />
            </button>
            <button
              onClick={handleFavoriteClick}
              className={`p-2 rounded-xl border transition-all duration-200 ${
                favorite
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                  : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500 hover:bg-rose-500/5'
              }`}
              title={favorite ? 'Remove from favorites' : 'Save college'}
            >
              <Heart className={`h-4 w-4 ${favorite ? 'fill-rose-500' : ''}`} />
            </button>
          </div>
        </div>

        <Link to={`/colleges/${college.sno}`} className="block mt-4 focus:outline-none">
          <h3 className="font-extrabold text-base line-clamp-2 text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-200">
            {college.institutionName}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-semibold">
            Code: {college.instCode} &bull; Type: {college.type}
          </p>
        </Link>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center space-x-1.5 min-w-0">
            <MapPin className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{college.place}, {college.dist}</span>
          </div>
          <div className="flex items-center space-x-1.5 min-w-0">
            <Landmark className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{college.affl}</span>
          </div>
          <div className="flex items-center space-x-1.5 min-w-0">
            <Calendar className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
            <span>Estd: {college.estd || 'N/A'}</span>
          </div>
          <div className="flex items-center space-x-1.5 min-w-0 font-bold text-slate-700 dark:text-slate-200">
            <IndianRupee className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
            <span>₹{college.collFee ? college.collFee.toLocaleString() : 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Card Footer / Cutoff Rank display */}
      <div className="p-4 bg-slate-50/50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
        {cutoffRank !== null ? (
          <div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
              Last Cutoff Rank
            </p>
            <p className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
              {cutoffRank.toLocaleString()}
            </p>
          </div>
        ) : (
          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">
            EAMCET Cutoffs Available
          </div>
        )}
        <Link
          to={`/colleges/${college.sno}`}
          className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 flex items-center space-x-0.5 group/btn"
        >
          <span>View Details</span>
          <span className="transform group-hover/btn:translate-x-0.5 transition-transform duration-200">&rarr;</span>
        </Link>
      </div>
    </div>
  );
};

export default CollegeCard;
