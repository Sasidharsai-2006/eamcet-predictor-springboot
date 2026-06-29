import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Loader from '../components/Loader';
import ErrorComponent from '../components/ErrorComponent';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Cell,
} from 'recharts';
import { BarChart3, School, Sparkles, Map, Network } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { stats, fetchDashboardStats, isLoading, error } = useApp();

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  if (isLoading) return <Loader message="Compiling analytics & rendering charts..." />;
  if (error || !stats) return <ErrorComponent message={error || 'Stats not available.'} onRetry={fetchDashboardStats} />;

  // Format District data: Array of { name: districtCode, value: count }
  const districtData = Object.entries(stats.districtDistribution)
    .map(([key, val]) => ({ name: key.toUpperCase(), value: val }))
    .sort((a, b) => b.value - a.value); // Sort descending

  // Format Branch data: Top 15 branches
  const branchData = Object.entries(stats.branchDistribution)
    .map(([key, val]) => ({ name: key.toUpperCase(), value: val }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 15); // Top 15

  // Custom colors for charts

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-slide-up">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-sans flex items-center gap-2">
          <BarChart3 className="h-7 w-7 text-indigo-500" />
          <span>Analytics Dashboard</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-light mt-1">
          Explore spatial and structural distributions of EAMCET college branches.
        </p>
      </div>

      {/* Top Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
              Total Colleges
            </span>
            <p className="text-3xl font-black text-slate-900 dark:text-white">
              {stats.totalColleges}
            </p>
          </div>
          <div className="p-3 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-2xl">
            <School className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
              Total Branches
            </span>
            <p className="text-3xl font-black text-slate-900 dark:text-white">
              {stats.totalBranches}
            </p>
          </div>
          <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl">
            <Network className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
              Data Matrix Rows
            </span>
            <p className="text-3xl font-black text-slate-900 dark:text-white">
              1,312
            </p>
          </div>
          <div className="p-3 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-2xl">
            <Sparkles className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
              Total Districts
            </span>
            <p className="text-3xl font-black text-slate-900 dark:text-white">
              {districtData.length}
            </p>
          </div>
          <div className="p-3 bg-pink-500/10 text-pink-600 dark:text-pink-400 rounded-2xl">
            <Map className="h-6 w-6" />
          </div>
        </div>
      </section>

      {/* Chart Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* District wise distribution */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              District-wise College Branch Count
            </h3>
            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-400 font-bold uppercase">
              Location Matrix
            </span>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" className="hidden dark:block" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(14, 160, 234, 0.05)' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
                <Bar dataKey="value" fill="url(#colorDistrict)" radius={[4, 4, 0, 0]}>
                  <Cell fill="#0ea0ea" />
                  <Cell fill="#38b0f8" />
                  <Cell fill="#6366f1" />
                  <Cell fill="#818cf8" />
                  <Cell fill="#a855f7" />
                  <Cell fill="#c084fc" />
                  <Cell fill="#ec4899" />
                </Bar>
                <defs>
                  <linearGradient id="colorDistrict" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea0ea" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Branch wise distribution */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              Branch-wise Seats/Streams (Top 15)
            </h3>
            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-400 font-bold uppercase">
              Specialization Matrix
            </span>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={branchData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" className="hidden dark:block" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
                <Area type="monotone" dataKey="value" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorBranch)" />
                <defs>
                  <linearGradient id="colorBranch" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
