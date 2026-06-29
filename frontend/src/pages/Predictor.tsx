import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';

const Predictor: React.FC = () => {
  const { districts, branches, predict, isLoading } = useApp();
  const navigate = useNavigate();

  const [rank, setRank] = useState<string>('');
  const [category, setCategory] = useState<string>('OC');
  const [gender, setGender] = useState<string>('Boys');
  const [branch, setBranch] = useState<string>('All');
  const [district, setDistrict] = useState<string>('All');
  const [collegeType, setCollegeType] = useState<string>('All');

  const [validationError, setValidationError] = useState<string | null>(null);

  const categories = [
    { value: 'OC', label: 'OC (Open Category)' },
    { value: 'OC_EWS', label: 'EWS (Economically Weaker Section)' },
    { value: 'SC', label: 'SC (Scheduled Caste)' },
    { value: 'ST', label: 'ST (Scheduled Tribe)' },
    { value: 'BCA', label: 'BC-A (Backward Class A)' },
    { value: 'BCB', label: 'BC-B (Backward Class B)' },
    { value: 'BCC', label: 'BC-C (Backward Class C)' },
    { value: 'BCD', label: 'BC-D (Backward Class D)' },
    { value: 'BCE', label: 'BC-E (Backward Class E)' },
  ];

  const collegeTypes = [
    { value: 'All', label: 'All Types' },
    { value: 'PVT', label: 'PVT (Private)' },
    { value: 'SF', label: 'SF (Self Finance)' },
    { value: 'UNIV', label: 'UNIV (University)' },
    { value: 'SS', label: 'SS (Self-Supporting / Special)' },
    { value: 'PU', label: 'PU (Private University)' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const parsedRank = parseInt(rank, 10);
    if (isNaN(parsedRank) || parsedRank <= 0) {
      setValidationError('Please enter a valid rank greater than 0.');
      return;
    }

    try {
      await predict({
        rank: parsedRank,
        category,
        gender,
        branch,
        district,
        collegeType,
      });
      // Navigate to results page
      navigate('/results');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="space-y-8 animate-slide-up">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex p-3 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-2xl">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-sans">
            EAMCET College Predictor
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-light">
            Fill in your counseling choices below to calculate the engineering colleges you have high probability of matching.
          </p>
        </div>

        {/* Form Card */}
        <div className="glass-card overflow-hidden shadow-xl">
          <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
            {validationError && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-semibold">
                {validationError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Rank Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-1">
                  Candidates EAMCET Rank
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 25000"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Gender Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                >
                  <option value="Boys">Boys / Male</option>
                  <option value="Girls">Girls / Female</option>
                </select>
              </div>

              {/* Category Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Reserved Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                >
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Branch Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Preferred Branch
                </label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                >
                  <option value="All">All Branches</option>
                  {branches.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* District Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Preferred District
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                >
                  <option value="All">All Districts</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* College Type Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  College Management Type
                </label>
                <select
                  value={collegeType}
                  onChange={(e) => setCollegeType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                >
                  {collegeTypes.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 disabled:opacity-50 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/10 active:scale-[0.99] transition-all flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <span>Computing Matches...</span>
                ) : (
                  <>
                    <span>Predict Colleges</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Predictor;
