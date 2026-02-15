
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import GameCard from './components/GameCard';
import Footer from './components/Footer';
import { gamesData } from './data/games';

const App = () => {
  const [view, setView] = useState('home');
  const [selectedGameId, setSelectedGameId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('nebula_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nebula_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const allGames = gamesData;

  const filteredGames = useMemo(() => {
    return allGames.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || game.category === selectedCategory;
      const isFavorite = view === 'favorites' ? favorites.includes(game.id) : true;
      
      return matchesSearch && matchesCategory && isFavorite;
    });
  }, [allGames, searchQuery, selectedCategory, favorites, view]);

  const featuredGames = useMemo(() => {
    return allGames.filter(g => g.isFeatured);
  }, [allGames]);

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const openGame = (id) => {
    setSelectedGameId(id);
    setView('game');
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setView('home');
    setSelectedGameId(null);
  };

  const goFavorites = () => {
    setView('favorites');
    setSelectedGameId(null);
  };

  const activeGame = allGames.find(g => g.id === selectedGameId);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200">
      <Navbar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onGoHome={goHome}
        onGoFavorites={goFavorites}
      />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 md:px-8 py-8">
        {view === 'game' && activeGame ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={goHome}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                >
                  <i className="fas fa-arrow-left"></i>
                </button>
                <div>
                  <h2 className="text-2xl font-bold text-white">{activeGame.title}</h2>
                  <p className="text-slate-400 text-sm">{activeGame.category}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={(e) => toggleFavorite(e, activeGame.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    favorites.includes(activeGame.id) 
                      ? 'bg-rose-600 text-white' 
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <i className={`${favorites.includes(activeGame.id) ? 'fas' : 'far'} fa-heart`}></i>
                  {favorites.includes(activeGame.id) ? 'Favorited' : 'Favorite'}
                </button>
              </div>
            </div>

            <div className="relative aspect-video w-full bg-black rounded-2xl shadow-2xl border-4 border-slate-800 overflow-hidden ring-1 ring-indigo-500/20">
              <iframe 
                src={activeGame.url} 
                className="w-full h-full border-none"
                title={activeGame.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="md:col-span-2 space-y-4">
                <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2">About {activeGame.title}</h3>
                <p className="text-slate-300 leading-relaxed text-lg">
                  {activeGame.description}
                </p>
                <div className="flex gap-4 pt-4">
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex-1 text-center">
                    <i className="fas fa-star text-amber-400 mb-2 block text-xl"></i>
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Rating</span>
                    <p className="text-white font-bold text-lg">4.9 / 5.0</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex-1 text-center">
                    <i className="fas fa-gamepad text-indigo-400 mb-2 block text-xl"></i>
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Players</span>
                    <p className="text-white font-bold text-lg">1.2M+</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex-1 text-center">
                    <i className="fas fa-history text-emerald-400 mb-2 block text-xl"></i>
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Added</span>
                    <p className="text-white font-bold text-lg">2 Days Ago</p>
                  </div>
                </div>
              </div>
              
              <aside className="space-y-6">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <i className="fas fa-fire text-orange-500"></i>
                  Suggested Games
                </h4>
                <div className="space-y-4">
                  {allGames.filter(g => g.id !== activeGame.id).slice(0, 3).map(game => (
                    <div 
                      key={game.id}
                      onClick={() => openGame(game.id)}
                      className="flex gap-4 p-2 rounded-xl hover:bg-slate-900 cursor-pointer transition-colors group"
                    >
                      <img src={game.thumbnail} className="w-24 aspect-video rounded-lg object-cover ring-1 ring-slate-800 group-hover:ring-indigo-500" />
                      <div>
                        <h5 className="text-sm font-bold text-slate-200 group-hover:text-white">{game.title}</h5>
                        <p className="text-[10px] text-slate-500 uppercase mt-1">{game.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        ) : (
          <>
            {view === 'home' && searchQuery === '' && selectedCategory === 'All' && (
              <section className="mb-12 relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 md:p-12">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-l from-indigo-500/50 to-transparent blur-3xl"></div>
                  <i className="fas fa-rocket text-indigo-500 text-[300px] absolute top-1/2 right-10 -translate-y-1/2 rotate-12"></i>
                </div>
                
                <div className="relative z-10 max-w-2xl">
                  <span className="px-3 py-1 rounded-full bg-indigo-600/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4 inline-block">New Games Weekly</span>
                  <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">Play The Best <span className="text-indigo-500 underline decoration-indigo-800 underline-offset-8">Unblocked</span> Games Anywhere.</h2>
                  <p className="text-slate-400 text-lg mb-8">Access a massive library of browser games optimized for speed and compatibility. No blocks, no limits, just gaming.</p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => featuredGames.length > 0 && openGame(featuredGames[0].id)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-xl shadow-indigo-900/40 flex items-center gap-2"
                    >
                      <i className="fas fa-play"></i> Play Now
                    </button>
                    <button className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-xl transition-all border border-slate-700">
                      Learn More
                    </button>
                  </div>
                </div>
              </section>
            )}

            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-white flex items-center gap-3">
                <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                {view === 'favorites' ? 'Your Favorite Games' : searchQuery ? `Results for "${searchQuery}"` : selectedCategory !== 'All' ? `${selectedCategory} Games` : 'Browse All Games'}
              </h2>
              <div className="text-slate-500 text-sm font-medium">
                {filteredGames.length} games found
              </div>
            </div>

            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredGames.map(game => (
                  <GameCard 
                    key={game.id} 
                    game={game} 
                    isFavorite={favorites.includes(game.id)}
                    onToggleFavorite={toggleFavorite}
                    onClick={openGame}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
                <div className="bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-search text-3xl text-slate-600"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No games found</h3>
                <p className="text-slate-500">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setView('home'); }}
                  className="mt-6 text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
