import React, { useState, useMemo } from 'react';
import { Search, Gamepad2, X, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './games.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeGame, setActiveGame] = useState(null);

  const categories = useMemo(() => {
    const cats = new Set(gamesData.map(g => g.category));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-[#00ff41] text-black rounded-lg">
              <Gamepad2 size={32} />
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">
              Vault<span className="text-[#00ff41]">Games</span>
            </h1>
          </div>
          <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">
            Unblocked // High Performance // No Limits
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-auto">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-[#00ff41] transition-colors" size={20} />
            <input
              type="text"
              placeholder="SEARCH PROTOCOL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 bg-[#1a1a1a] border-2 border-zinc-800 focus:border-[#00ff41] outline-none py-3 pl-12 pr-4 font-mono text-sm transition-all rounded-none"
            />
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1 font-mono text-xs uppercase tracking-wider border-2 transition-all ${
              selectedCategory === cat 
                ? 'bg-[#00ff41] border-[#00ff41] text-black' 
                : 'bg-transparent border-zinc-800 text-zinc-500 hover:border-zinc-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto">
        {filteredGames.length > 0 ? (
          <div className="game-grid">
            {filteredGames.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setActiveGame(game)}
                className="group cursor-pointer bg-[#1a1a1a] border-2 border-zinc-800 hover:border-[#00ff41] transition-all relative overflow-hidden"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={game.thumbnail}
                    alt={game.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                  <div className="absolute top-2 right-2 bg-black/80 border border-zinc-700 px-2 py-0.5 text-[10px] font-mono uppercase text-[#00ff41]">
                    {game.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-1 group-hover:text-[#00ff41] transition-colors">
                    {game.title}
                  </h3>
                  <p className="text-zinc-500 text-xs line-clamp-2 font-mono">
                    {game.description}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#00ff41] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-zinc-800">
            <p className="font-mono text-zinc-500 uppercase tracking-widest">No games found in the vault.</p>
          </div>
        )}
      </main>

      {/* Game Player Modal */}
      <AnimatePresence>
        {activeGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-6xl bg-[#1a1a1a] border-2 border-[#00ff41] flex flex-col h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-4 border-b-2 border-zinc-800 flex items-center justify-between bg-black">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-black uppercase italic tracking-tighter">
                    {activeGame.title}
                  </h2>
                  <span className="hidden md:inline-block px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] font-mono uppercase">
                    {activeGame.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setActiveGame(null)}
                    className="p-2 hover:bg-[#00ff41] hover:text-black transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Iframe Container */}
              <div className="flex-1 bg-black relative">
                <iframe
                  src={activeGame.iframeUrl}
                  className="w-full h-full border-none"
                  title={activeGame.title}
                  allowFullScreen
                />
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t-2 border-zinc-800 flex items-center justify-between font-mono text-[10px] uppercase text-zinc-500">
                <div className="flex gap-4">
                  <span>Status: Operational</span>
                  <span>Latency: Optimized</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy size={12} className="text-[#00ff41]" />
                  <span>Vault Games Network</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Decoration */}
      <footer className="max-w-7xl mx-auto mt-20 pt-8 border-t-2 border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
        <p>© 2026 VAULT GAMES // UNBLOCKED ACCESS</p>
        <div className="flex gap-8">
          <span className="hover:text-[#00ff41] cursor-pointer">Terms</span>
          <span className="hover:text-[#00ff41] cursor-pointer">Privacy</span>
          <span className="hover:text-[#00ff41] cursor-pointer">Support</span>
        </div>
      </footer>
    </div>
  );
}
