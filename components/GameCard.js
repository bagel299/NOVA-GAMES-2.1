
import React from 'react';

const GameCard = ({ game, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div 
      onClick={() => onClick(game.id)}
      className="group relative bg-slate-800 rounded-xl overflow-hidden cursor-pointer border border-slate-700 hover:border-indigo-500 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-900/20"
    >
      {/* Thumbnail */}
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={game.thumbnail} 
          alt={game.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
        
        {/* Favorite Toggle */}
        <button 
          onClick={(e) => onToggleFavorite(e, game.id)}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-slate-900/60 backdrop-blur-md flex items-center justify-center text-white hover:bg-rose-600 transition-colors"
        >
          <i className={`${isFavorite ? 'fas' : 'far'} fa-heart ${isFavorite ? 'text-rose-400' : 'text-white'}`}></i>
        </button>

        {/* Featured Badge */}
        {game.isFeatured && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-indigo-600 text-[10px] font-bold uppercase tracking-wider text-white">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-slate-100 truncate pr-4">{game.title}</h3>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-700 text-slate-300 uppercase">
            {game.category}
          </span>
        </div>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {game.description}
        </p>
      </div>
    </div>
  );
};

export default GameCard;
