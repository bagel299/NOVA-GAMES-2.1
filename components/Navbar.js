
import React from 'react';
import { GameCategory } from '../types.js';

const Navbar = ({ 
  searchQuery, 
  setSearchQuery, 
  selectedCategory, 
  setSelectedCategory,
  onGoHome,
  onGoFavorites
}) => {
  const categories = ["All", ...Object.values(GameCategory)];

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={onGoHome}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-500 transition-colors">
            <i className="fas fa-user-astronaut text-white text-xl"></i>
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white">NEBULA<span className="text-indigo-500">GAMES</span></h1>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-md w-full">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input 
            type="text" 
            placeholder="Search games..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-200"
          />
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onGoFavorites}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors px-3 py-2 rounded-md hover:bg-slate-800"
          >
            <i className="fas fa-heart text-rose-500"></i>
            <span>Favorites</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto mt-4 overflow-x-auto hide-scrollbar">
        <div className="flex gap-2 pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
