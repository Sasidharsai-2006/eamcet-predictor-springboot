import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GitCompare, Trash2, ArrowRight } from 'lucide-react';

const CompareColleges: React.FC = () => {
  const { compareList, removeFromCompare } = useApp();

  if (compareList.length === 0) {
    return (
      <div className="py-16 px-4 text-center max-w-lg mx-auto space-y-6 animate-fade-in">
        <div className="p-4 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
          <GitCompare className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Compare List is Empty</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light">
          Add up to 3 colleges to your comparison list from the results page or predictor view to analyze details side-by-side.
        </p>
        <Link
          to="/results"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/10 active:scale-95 transition-all"
        >
          <span>Find Colleges to Compare</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const rows = [
    { label: 'College Code', getValue: (c: any) => c.instCode.toUpperCase() },
    { label: 'Branch Code', getValue: (c: any) => c.branchCode.toUpperCase() },
    { label: 'District', getValue: (c: any) => c.dist },
    { label: 'Place', getValue: (c: any) => c.place },
    { label: 'Annual Fee', getValue: (c: any) => c.collFee ? `₹${c.collFee.toLocaleString()}` : 'N/A' },
    { label: 'Affiliated University', getValue: (c: any) => c.affl },
    { label: 'College Type', getValue: (c: any) => c.type },
    { label: 'Estd Year', getValue: (c: any) => c.estd || 'N/A' },
    { label: 'Coeducation', getValue: (c: any) => c.coed },
  ];

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-sans flex items-center gap-2">
          <GitCompare className="h-7 w-7 text-indigo-500" />
          <span>Compare Institutions</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-light mt-1">
          Compare key features, locations, and annual fee statistics side-by-side (max 3 colleges).
        </p>
      </div>

      {/* Grid Comparison Table */}
      <div className="overflow-x-auto rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-md glass-panel">
        <table className="w-full border-collapse min-w-[700px]">
          <thead>
            {/* Headers: College names & close buttons */}
            <tr className="border-b border-slate-200/50 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/30">
              <th className="px-6 py-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest w-1/4">
                Comparison Feature
              </th>
              {compareList.map((c) => (
                <th key={c.sno} className="px-6 py-6 text-left relative w-1/4">
                  <div className="space-y-3 pr-8">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-2">
                      {c.institutionName}
                    </h3>
                    <div className="flex gap-1.5">
                      <Link
                        to={`/colleges/${c.sno}`}
                        className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
                      >
                        Profile &rarr;
                      </Link>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCompare(c.sno)}
                    className="absolute top-6 right-6 p-2 rounded-xl border border-red-500/10 text-red-400 hover:text-red-600 hover:bg-red-500/5 transition-all"
                    title="Remove from compare"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </th>
              ))}
              {/* Fill remaining empty headers up to 3 columns */}
              {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                <th key={i} className="px-6 py-6 text-left text-slate-300 dark:text-slate-700 w-1/4">
                  <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center text-xs font-semibold flex items-center justify-center h-20">
                    <Link to="/results" className="hover:text-brand-500 transition-colors">
                      + Add College
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800/50 text-sm">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/20 dark:hover:bg-slate-800/10 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-400 text-xs uppercase tracking-wider">
                  {row.label}
                </td>
                {compareList.map((c) => (
                  <td key={c.sno} className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">
                    {row.getValue(c)}
                  </td>
                ))}
                {/* Empty cells */}
                {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} className="px-6 py-4 text-slate-300 dark:text-slate-800">
                    -
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompareColleges;
