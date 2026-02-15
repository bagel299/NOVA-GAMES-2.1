
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <i className="fas fa-user-astronaut text-white text-sm"></i>
            </div>
            <h1 className="text-lg font-black tracking-tighter text-white">NEBULA<span className="text-indigo-500">GAMES</span></h1>
          </div>
          <p className="text-slate-500 text-sm max-w-xs">
            Your premium destination for the best unblocked web games. Fast, secure, and always fun.
          </p>
        </div>
        
        <div className="flex gap-12">
          <div className="flex flex-col gap-2">
            <h4 className="text-slate-100 font-bold mb-2">Explore</h4>
            <a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Action</a>
            <a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Puzzle</a>
            <a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Arcade</a>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-slate-100 font-bold mb-2">Support</h4>
            <a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Contact</a>
          </div>
        </div>

        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
            <i className="fab fa-discord"></i>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs">
        &copy; {new Date().getFullYear()} Nebula Games. All rights reserved. Some games are property of their respective owners.
      </div>
    </footer>
  );
};

export default Footer;
