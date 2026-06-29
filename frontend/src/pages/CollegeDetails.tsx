import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCollegeById } from '../services/api';
import type { CollegeDetailsDTO } from '../services/api';
import Loader from '../components/Loader';
import ErrorComponent from '../components/ErrorComponent';
import { useApp } from '../context/AppContext';
import { Heart, GitCompare, ArrowLeft, Landmark, MapPin, Calendar, Award, IndianRupee } from 'lucide-react';

const CollegeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToFavorites, removeFromFavorites, isFavorite, addToCompare, removeFromCompare, isComparing } = useApp();

  const [details, setDetails] = useState<CollegeDetailsDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter columns to display to keep UI readable
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | 'OC' | 'SC' | 'ST' | 'BC' | 'EWS'>('ALL');

  useEffect(() => {
    if (id) {
      fetchDetails(parseInt(id, 10));
    }
  }, [id]);

  const fetchDetails = async (collegeId: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getCollegeById(collegeId);
      setDetails(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load college details. Please verify connection.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <Loader message="Fetching college profile & cutoffs..." />;
  if (error || !details) return <ErrorComponent message={error || 'College details not found.'} onRetry={() => id && fetchDetails(parseInt(id, 10))} />;

  // Find target ID for Favorite/Compare toggles
  const sampleSno = details.branches[0]?.sno || parseInt(id || '0', 10);
  const favorite = isFavorite(sampleSno);
  const comparing = isComparing(sampleSno);

  const handleFavoriteClick = () => {
    const simpleCollege = {
      sno: sampleSno,
      instCode: details.instCode,
      institutionName: details.institutionName,
      branchCode: details.branches[0]?.branchCode || '',
      type: details.type,
      dist: details.dist,
      place: details.place,
      coed: details.coed,
      affl: details.affl,
      estd: details.estd,
      collFee: details.collFee,
    };
    if (favorite) {
      removeFromFavorites(sampleSno);
    } else {
      addToFavorites(simpleCollege);
    }
  };

  const handleCompareClick = () => {
    const simpleCollege = {
      sno: sampleSno,
      instCode: details.instCode,
      institutionName: details.institutionName,
      branchCode: details.branches[0]?.branchCode || '',
      type: details.type,
      dist: details.dist,
      place: details.place,
      coed: details.coed,
      affl: details.affl,
      estd: details.estd,
      collFee: details.collFee,
    };
    if (comparing) {
      removeFromCompare(sampleSno);
    } else {
      addToCompare(simpleCollege);
    }
  };

  // Filter category columns dynamically based on selection
  const getCutoffHeaders = () => {
    const all = [
      { key: 'OC_BOYS', label: 'OC Boys' },
      { key: 'OC_GIRLS', label: 'OC Girls' },
      { key: 'OC_EWS_BOYS', label: 'EWS Boys' },
      { key: 'OC_EWS_GIRLS', label: 'EWS Girls' },
      { key: 'SC_BOYS', label: 'SC Boys' },
      { key: 'SC_GIRLS', label: 'SC Girls' },
      { key: 'ST_BOYS', label: 'ST Boys' },
      { key: 'ST_GIRLS', label: 'ST Girls' },
      { key: 'BCA_BOYS', label: 'BC-A Boys' },
      { key: 'BCA_GIRLS', label: 'BC-A Girls' },
      { key: 'BCB_BOYS', label: 'BC-B Boys' },
      { key: 'BCB_GIRLS', label: 'BC-B Girls' },
      { key: 'BCC_BOYS', label: 'BC-C Boys' },
      { key: 'BCC_GIRLS', label: 'BC-C Girls' },
      { key: 'BCD_BOYS', label: 'BC-D Boys' },
      { key: 'BCD_GIRLS', label: 'BC-D Girls' },
      { key: 'BCE_BOYS', label: 'BC-E Boys' },
      { key: 'BCE_GIRLS', label: 'BC-E Girls' },
    ];

    if (categoryFilter === 'ALL') return all;
    return all.filter(col => col.key.startsWith(categoryFilter) || (categoryFilter === 'BC' && col.key.startsWith('BC')));
  };

  const headers = getCutoffHeaders();

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Back Button */}
      <div>
        <Link
          to="/results"
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to College List</span>
        </Link>
      </div>

      {/* College Profile Card */}
      <section className="glass-card overflow-hidden p-6 sm:p-8 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 uppercase">
                Code: {details.instCode}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Type: {details.type}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Co-Ed: {details.coed}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {details.institutionName}
            </h1>

            {/* Profile Icons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0" />
                <span>{details.place}, {details.dist} District</span>
              </div>
              <div className="flex items-center space-x-2">
                <Landmark className="h-4 w-4 text-slate-400 flex-shrink-0" />
                <span>Affiliated: {details.affl}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-slate-400 flex-shrink-0" />
                <span>Established: {details.estd || 'N/A'}</span>
              </div>
              <div className="flex items-center space-x-2 font-bold text-slate-950 dark:text-slate-100">
                <IndianRupee className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <span>Annual Fee: ₹{details.collFee ? details.collFee.toLocaleString() : 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 self-start md:self-auto">
            <button
              onClick={handleCompareClick}
              className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                comparing
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-600'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <GitCompare className="h-4 w-4" />
              <span>{comparing ? 'Comparing' : 'Compare'}</span>
            </button>
            <button
              onClick={handleFavoriteClick}
              className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                favorite
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-300 hover:bg-rose-500/5 hover:text-rose-500'
              }`}
            >
              <Heart className={`h-4 w-4 ${favorite ? 'fill-rose-500' : ''}`} />
              <span>{favorite ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Available Branches & Cutoffs Matrix */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Award className="h-5 w-5 text-indigo-500" />
              <span>Available Branches & Cutoffs</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The matrix below displays historical closing cutoff ranks for each engineering stream offered.
            </p>
          </div>

          {/* Cutoffs category filter */}
          <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200/50 dark:border-slate-800/80 self-start sm:self-auto text-[10px] font-bold">
            {(['ALL', 'OC', 'EWS', 'SC', 'ST', 'BC'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  categoryFilter === cat
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm glass-panel max-w-full">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-900/30 text-xs font-bold text-slate-500 dark:text-slate-400 border-b border-slate-200/50 dark:border-slate-800/80 uppercase">
                <th className="px-5 py-4 sticky left-0 bg-slate-50/70 dark:bg-slate-900/30 backdrop-blur-sm z-10 w-24">Branch</th>
                {headers.map(col => (
                  <th key={col.key} className="px-5 py-4 text-center font-semibold">{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800/50 text-sm">
              {details.branches.map((b) => (
                <tr
                  key={b.sno}
                  className="hover:bg-slate-50/40 dark:hover:bg-slate-800/10 transition-colors duration-150"
                >
                  {/* Branch Code */}
                  <td className="px-5 py-4 font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-slate-950 z-10 w-24 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                    {b.branchCode}
                  </td>

                  {/* Cutoff columns */}
                  {headers.map(col => {
                    const val = b.cutoffs[col.key];
                    const num = val !== null && val !== undefined ? parseInt(val.toString().trim(), 10) : NaN;
                    const displayVal = isNaN(num) ? '-' : num.toLocaleString();

                    return (
                      <td
                        key={col.key}
                        className={`px-5 py-4 text-center font-semibold ${
                          isNaN(num)
                            ? 'text-slate-300 dark:text-slate-700'
                            : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {displayVal}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default CollegeDetails;
