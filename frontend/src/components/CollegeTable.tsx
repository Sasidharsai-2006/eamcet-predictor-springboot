import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { CollegeDTO, PredictionResponse } from '../services/api';
import { Heart, GitCompare, Eye, ArrowUp, ArrowDown } from 'lucide-react';

interface CollegeTableProps {
  colleges: (CollegeDTO | PredictionResponse)[];
  isPrediction?: boolean;
  onSort?: (field: string) => void;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
}

const CollegeTable: React.FC<CollegeTableProps> = ({
  colleges,
  isPrediction = false,
  onSort,
  sortBy,
  sortDir,
}) => {
  const {
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    addToCompare,
    removeFromCompare,
    isComparing,
  } = useApp();

  const handleFavorite = (e: React.MouseEvent, college: CollegeDTO | PredictionResponse) => {
    e.preventDefault();
    const simple: CollegeDTO = {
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
    if (isFavorite(college.sno)) {
      removeFromFavorites(college.sno);
    } else {
      addToFavorites(simple);
    }
  };

  const handleCompare = (e: React.MouseEvent, college: CollegeDTO | PredictionResponse) => {
    e.preventDefault();
    const simple: CollegeDTO = {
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
    if (isComparing(college.sno)) {
      removeFromCompare(college.sno);
    } else {
      addToCompare(simple);
    }
  };

  const renderSortIcon = (field: string) => {
    if (!onSort || sortBy !== field) return null;
    return sortDir === 'asc' ? (
      <ArrowUp className="inline-block ml-1 h-3 w-3" />
    ) : (
      <ArrowDown className="inline-block ml-1 h-3 w-3" />
    );
  };

  const SortHeader = ({ field, label }: { field: string; label: string }) => {
    if (!onSort) return <span className="font-semibold">{label}</span>;
    return (
      <button
        onClick={() => onSort(field)}
        className="flex items-center hover:text-slate-900 dark:hover:text-white font-semibold transition-colors focus:outline-none"
      >
        <span>{label}</span>
        {renderSortIcon(field)}
      </button>
    );
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm glass-panel">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50/70 dark:bg-slate-900/30 text-xs font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-200/50 dark:border-slate-800/80 uppercase">
            <th className="px-5 py-4"><SortHeader field="code" label="Code" /></th>
            <th className="px-5 py-4"><SortHeader field="name" label="College Name" /></th>
            <th className="px-5 py-4"><SortHeader field="branch" label="Branch" /></th>
            <th className="px-5 py-4"><SortHeader field="district" label="District" /></th>
            <th className="px-5 py-4">Place</th>
            <th className="px-5 py-4">University</th>
            <th className="px-5 py-4">Type</th>
            {isPrediction && <th className="px-5 py-4"><SortHeader field="cutoff" label="Cutoff Rank" /></th>}
            <th className="px-5 py-4"><SortHeader field="fee" label="Fee" /></th>
            <th className="px-5 py-4 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800/50 text-sm">
          {colleges.map((c) => {
            const isFav = isFavorite(c.sno);
            const isComp = isComparing(c.sno);
            const cutoff = isPrediction ? (c as PredictionResponse).cutoffRank : null;

            return (
              <tr
                key={c.sno}
                className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors duration-150 text-slate-700 dark:text-slate-200"
              >
                {/* Inst Code */}
                <td className="px-5 py-4 font-bold text-slate-900 dark:text-white uppercase truncate">
                  {c.instCode}
                </td>
                
                {/* Inst Name */}
                <td className="px-5 py-4 font-semibold max-w-xs truncate">
                  <Link
                    to={`/colleges/${c.sno}`}
                    className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    {c.institutionName}
                  </Link>
                </td>

                {/* Branch */}
                <td className="px-5 py-4">
                  <span className="px-2.5 py-1 text-xs font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-lg">
                    {c.branchCode}
                  </span>
                </td>

                {/* District */}
                <td className="px-5 py-4 font-semibold">{c.dist}</td>

                {/* Place */}
                <td className="px-5 py-4">{c.place}</td>

                {/* Affiliated */}
                <td className="px-5 py-4 text-slate-500 dark:text-slate-400 font-semibold">{c.affl}</td>

                {/* Type */}
                <td className="px-5 py-4 text-xs font-bold text-slate-500">{c.type}</td>

                {/* Cutoff Rank */}
                {isPrediction && (
                  <td className="px-5 py-4 font-bold text-indigo-600 dark:text-indigo-400">
                    {cutoff ? cutoff.toLocaleString() : 'N/A'}
                  </td>
                )}

                {/* Fee */}
                <td className="px-5 py-4 font-bold text-emerald-600 dark:text-emerald-400">
                  {c.collFee ? `₹${c.collFee.toLocaleString()}` : 'N/A'}
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center justify-center space-x-1.5">
                    {/* View Details */}
                    <Link
                      to={`/colleges/${c.sno}`}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-brand-500 hover:bg-brand-500/5 transition-all"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>

                    {/* Compare */}
                    <button
                      onClick={(e) => handleCompare(e, c)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isComp
                          ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-600'
                          : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-indigo-500 hover:bg-indigo-500/5'
                      }`}
                      title="Compare College"
                    >
                      <GitCompare className="h-4 w-4" />
                    </button>

                    {/* Favorite */}
                    <button
                      onClick={(e) => handleFavorite(e, c)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isFav
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                          : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500 hover:bg-rose-500/5'
                      }`}
                      title="Save College"
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500' : ''}`} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CollegeTable;
