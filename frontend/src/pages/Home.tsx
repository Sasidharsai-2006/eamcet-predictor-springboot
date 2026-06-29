import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles, BarChart3, Bookmark, GitCompare, School, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const { stats, fetchDashboardStats } = useApp();

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const features = [
    {
      title: 'College Predictor',
      description: 'Enter your EAMCET rank, category, and gender to predict the most likely college and branches you can secure.',
      link: '/predictor',
      color: 'from-blue-600 to-cyan-600',
      icon: Sparkles,
    },
    {
      title: 'Analytics Dashboard',
      description: 'Explore district-wise, branch-wise, and college type distributions with interactive visualizations.',
      link: '/dashboard',
      color: 'from-indigo-600 to-purple-600',
      icon: BarChart3,
    },
    {
      title: 'Compare Colleges',
      description: 'Compare fee structure, affiliated university, and cutoffs side-by-side to make the right choice.',
      link: '/compare',
      color: 'from-pink-600 to-rose-600',
      icon: GitCompare,
    },
    {
      title: 'Saved Favorites',
      description: 'Keep track of your shortlisted colleges. Save and retrieve them instantly during the counseling process.',
      link: '/favorites',
      color: 'from-amber-600 to-orange-600',
      icon: Bookmark,
    },
  ];

  return (
    <div className="space-y-16 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-16 sm:py-24 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-brand-950 to-slate-900 border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-transparent to-transparent"></div>
        
        {/* Animated glowing blob */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-500/10 rounded-full blur-[80px] pointer-events-none animate-pulse-slow"></div>

        <div className="relative max-w-3xl px-4 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-brand-500/20 text-brand-400 border border-brand-500/30 uppercase tracking-widest animate-bounce">
            <Sparkles className="h-3 w-3" /> AP EAMCET Counseling {new Date().getFullYear()}
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans">
            Predict Your Next <br />
            <span className="text-gradient">Engineering College</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Unleash the power of data-driven predictions. Get real-time predictions based on previous years' counseling cutoffs and filter by district, branch, and fees.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/predictor"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <span>Predict My College</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/results"
              className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 hover:text-white font-bold rounded-2xl active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <School className="h-5 w-5" />
              <span>Browse Colleges</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex items-center space-x-4">
          <div className="p-4 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-2xl">
            <School className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">
              {stats?.totalColleges || '300+'}
            </p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Unique Engineering Colleges
            </p>
          </div>
        </div>

        <div className="glass-card p-6 flex items-center space-x-4">
          <div className="p-4 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">
              {stats?.totalBranches || '40+'}
            </p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Specialized Branch Streams
            </p>
          </div>
        </div>

        <div className="glass-card p-6 flex items-center space-x-4">
          <div className="p-4 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-2xl">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">
              1,312
            </p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Branch-wise Cutoff Matrix Rows
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-sans">
            Premium Analysis Tools
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Explore advanced toolsets designed to help candidates secure their dream college branches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="glass-card p-8 hover:translate-y-[-4px] transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 bg-gradient-to-tr ${feature.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <Link
                    to={feature.link}
                    className="inline-flex items-center text-xs font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 space-x-1 group/link"
                  >
                    <span>Launch Tool</span>
                    <span className="transform group-hover/link:translate-x-0.5 transition-transform duration-200">&rarr;</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
