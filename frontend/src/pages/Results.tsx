import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { searchColleges } from '../services/api';
import type { CollegeDTO } from '../services/api';
import CollegeCard from '../components/CollegeCard';
import CollegeTable from '../components/CollegeTable';
import Loader from '../components/Loader';
import ErrorComponent from '../components/ErrorComponent';
import { Grid, List, Search, Filter, RefreshCw, Sparkles, School } from 'lucide-react';

const Results: React.FC = () => {
  const {
    predictions,
    predictionRequest,
    districts,
    branches,
    isLoading: predictionLoading,
    error: predictionError,
  } = useApp();

  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeTab, setActiveTab] = useState<'prediction' | 'explore'>(
    predictions.length > 0 ? 'prediction' : 'explore'
  );

  // Global search states (Explore Tab)
  const [exploreColleges, setExploreColleges] = useState<CollegeDTO[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('sno');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  
  // Pagination
  const [page, setPage] = useState(0);
  const [size] = useState(12);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [exploreLoading, setExploreLoading] = useState(false);
  const [exploreError, setExploreError] = useState<string | null>(null);

  // Filter state for prediction results in-memory
  const [predSearchQuery, setPredSearchQuery] = useState('');
  const [predBranch, setPredBranch] = useState('All');
  const [predDistrict, setPredDistrict] = useState('All');
  const [predType, setPredType] = useState('All');

  // Load explore colleges on query changes
  useEffect(() => {
    if (activeTab === 'explore') {
      fetchExploreColleges();
    }
  }, [activeTab, searchQuery, selectedBranch, selectedDistrict, selectedType, sortBy, sortDir, page]);

  const fetchExploreColleges = async () => {
    setExploreLoading(true);
    setExploreError(null);
    try {
      const res = await searchColleges({
        query: searchQuery,
        branch: selectedBranch,
        district: selectedDistrict,
        type: selectedType,
        page,
        size,
        sortBy,
        sortDir,
      });
      setExploreColleges(res.data.content);
      setTotalPages(res.data.totalPages);
      setTotalElements(res.data.totalElements);
    } catch (err: any) {
      console.error(err);
      setExploreError('Failed to fetch colleges. Please verify connection.');
    } finally {
      setExploreLoading(false);
    }
  };

  // Filter predictions in-memory
  const filteredPredictions = predictions.filter((p) => {
    const matchesSearch =
      p.institutionName.toLowerCase().includes(predSearchQuery.toLowerCase()) ||
      p.instCode.toLowerCase().includes(predSearchQuery.toLowerCase()) ||
      p.place.toLowerCase().includes(predSearchQuery.toLowerCase());
    const matchesBranch = predBranch === 'All' || p.branchCode.toLowerCase() === predBranch.toLowerCase();
    const matchesDist = predDistrict === 'All' || p.dist.toLowerCase() === predDistrict.toLowerCase();
    const matchesType = predType === 'All' || p.type.toLowerCase() === predType.toLowerCase();

    return matchesSearch && matchesBranch && matchesDist && matchesType;
  });

  const handleExploreSort = (field: string) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
    setPage(0);
  };

  const handleResetFilters = () => {
    if (activeTab === 'prediction') {
      setPredSearchQuery('');
      setPredBranch('All');
      setPredDistrict('All');
      setPredType('All');
    } else {
      setSearchQuery('');
      setSelectedBranch('All');
      setSelectedDistrict('All');
      setSelectedType('All');
      setSortBy('sno');
      setSortDir('asc');
      setPage(0);
    }
  };

  const collegeTypes = [
    { value: 'All', label: 'All Types' },
    { value: 'PVT', label: 'PVT (Private)' },
    { value: 'SF', label: 'SF (Self Finance)' },
    { value: 'UNIV', label: 'UNIV (University)' },
    { value: 'SS', label: 'SS (Self-Supporting / Special)' },
    { value: 'PU', label: 'PU (Private University)' },
  ];

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-sans flex items-center gap-2">
            <School className="h-7 w-7 text-brand-500" />
            <span>Colleges & Cutoffs</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-light mt-1">
            Browse through engineering colleges or predict eligible placements based on your rank.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800/80">
          <button
            onClick={() => setActiveTab('prediction')}
            disabled={predictions.length === 0}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'prediction'
                ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Predicted Matches ({predictions.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('explore')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'explore'
                ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span>Explore All Colleges</span>
          </button>
        </div>
      </div>

      {/* Prediction inputs summary */}
      {activeTab === 'prediction' && predictionRequest && (
        <div className="p-4 sm:p-5 bg-gradient-to-r from-indigo-500/10 to-brand-500/10 border border-brand-500/20 rounded-2xl flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Rank</span>
            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{predictionRequest.rank.toLocaleString()}</span>
          </div>
          <div>
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Category</span>
            <span className="font-bold">{predictionRequest.category}</span>
          </div>
          <div>
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Gender</span>
            <span className="font-bold">{predictionRequest.gender}</span>
          </div>
          <div>
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Filtered Branch</span>
            <span className="font-bold">{predictionRequest.branch}</span>
          </div>
          <div>
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Filtered District</span>
            <span className="font-bold">{predictionRequest.district}</span>
          </div>
          <div className="ml-auto flex items-center">
            <Link
              to="/predictor"
              className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Modify Request</span>
            </Link>
          </div>
        </div>
      )}

      {/* Main Grid: Filters + List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column: Filters */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Filter className="h-4 w-4 text-brand-500" />
                <span>Filters</span>
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-slate-400 hover:text-brand-500 transition-colors"
              >
                Reset
              </button>
            </div>

            {/* Filter controls */}
            <div className="space-y-4 mt-6">
              {/* Search Bar */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name, code..."
                    value={activeTab === 'prediction' ? predSearchQuery : searchQuery}
                    onChange={(e) => {
                      if (activeTab === 'prediction') {
                        setPredSearchQuery(e.target.value);
                      } else {
                        setSearchQuery(e.target.value);
                        setPage(0);
                      }
                    }}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>
              </div>

              {/* Branch Select */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Branch</label>
                <select
                  value={activeTab === 'prediction' ? predBranch : selectedBranch}
                  onChange={(e) => {
                    if (activeTab === 'prediction') {
                      setPredBranch(e.target.value);
                    } else {
                      setSelectedBranch(e.target.value);
                      setPage(0);
                    }
                  }}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-xs text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="All">All Branches</option>
                  {branches.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* District Select */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">District</label>
                <select
                  value={activeTab === 'prediction' ? predDistrict : selectedDistrict}
                  onChange={(e) => {
                    if (activeTab === 'prediction') {
                      setPredDistrict(e.target.value);
                    } else {
                      setSelectedDistrict(e.target.value);
                      setPage(0);
                    }
                  }}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-xs text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="All">All Districts</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Type Select */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Type</label>
                <select
                  value={activeTab === 'prediction' ? predType : selectedType}
                  onChange={(e) => {
                    if (activeTab === 'prediction') {
                      setPredType(e.target.value);
                    } else {
                      setSelectedType(e.target.value);
                      setPage(0);
                    }
                  }}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 text-xs text-slate-900 dark:text-white focus:outline-none"
                >
                  {collegeTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Column: College Results list */}
        <main className="lg:col-span-3 space-y-6">
          {/* Controls toolbar */}
          <div className="flex items-center justify-between p-4 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200/50 dark:border-slate-800/80 rounded-2xl">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Showing{' '}
              <strong className="text-slate-800 dark:text-white">
                {activeTab === 'prediction' ? filteredPredictions.length : totalElements}
              </strong>{' '}
              matching institutions
            </span>

            {/* Layout switchers */}
            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-xl border transition-all ${
                  viewMode === 'grid'
                    ? 'bg-brand-500/10 border-brand-500/30 text-brand-600 dark:text-brand-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
                title="Grid view"
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-xl border transition-all ${
                  viewMode === 'table'
                    ? 'bg-brand-500/10 border-brand-500/30 text-brand-600 dark:text-brand-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
                title="Table view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Results Output */}
          {activeTab === 'prediction' ? (
            /* Prediction Results Tab */
            predictionLoading ? (
              <Loader message="Recalculating predictions..." />
            ) : predictionError ? (
              <ErrorComponent message={predictionError} />
            ) : filteredPredictions.length === 0 ? (
              <div className="glass-panel p-12 text-center rounded-2xl border border-slate-200/50 dark:border-slate-800/85">
                <School className="h-10 w-10 text-slate-300 mx-auto" />
                <h3 className="mt-4 font-bold text-slate-700 dark:text-white">No Predicted Colleges</h3>
                <p className="mt-2 text-xs text-slate-400 dark:text-slate-500 max-w-sm mx-auto leading-relaxed">
                  No colleges matches your rank filter or query settings. Try relaxing the district or branch filters, or run a new prediction.
                </p>
                <Link
                  to="/predictor"
                  className="mt-6 inline-flex px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition-all active:scale-95"
                >
                  Predict Again
                </Link>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPredictions.map((college) => (
                  <CollegeCard key={college.sno} college={college} isPrediction={true} />
                ))}
              </div>
            ) : (
              <CollegeTable colleges={filteredPredictions} isPrediction={true} />
            )
          ) : (
            /* Global Explore Colleges Tab */
            exploreLoading ? (
              <Loader message="Loading directory colleges..." />
            ) : exploreError ? (
              <ErrorComponent message={exploreError} onRetry={fetchExploreColleges} />
            ) : exploreColleges.length === 0 ? (
              <div className="glass-panel p-12 text-center rounded-2xl">
                <School className="h-10 w-10 text-slate-300 mx-auto" />
                <h3 className="mt-4 font-bold text-slate-700 dark:text-white">No Colleges Found</h3>
                <p className="mt-2 text-xs text-slate-400 max-w-sm mx-auto">
                  We couldn't find any college branches matching your criteria. Try adjusting the search text or reset filters.
                </p>
              </div>
            ) : (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {exploreColleges.map((college) => (
                      <CollegeCard key={college.sno} college={college} />
                    ))}
                  </div>
                ) : (
                  <CollegeTable
                    colleges={exploreColleges}
                    onSort={handleExploreSort}
                    sortBy={sortBy}
                    sortDir={sortDir}
                  />
                )}

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-6 border-t border-slate-200/50 dark:border-slate-800/80">
                    <button
                      onClick={() => setPage(Math.max(0, page - 1))}
                      disabled={page === 0}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold rounded-xl transition-all"
                    >
                      Previous
                    </button>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Page {page + 1} of {totalPages}
                    </span>
                    <button
                      onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                      disabled={page === totalPages - 1}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold rounded-xl transition-all"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )
          )}
        </main>
      </div>
    </div>
  );
};

export default Results;
