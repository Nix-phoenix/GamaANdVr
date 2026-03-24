export default function Navigation() {
  return (
    <nav className="bg-gradient-to-r from-slate-900/80 to-purple-900/80 border-b border-purple-500/30 backdrop-blur-md relative">
      {/* Glow effect */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-3 flex gap-8 list-none relative z-10">
        <button className="pb-3 pt-2 text-cyan-400 font-mono font-bold text-sm border-b-2 border-cyan-400 hover:text-cyan-300 transition-colors tracking-wider uppercase">
          🎮 VR Dashboard
        </button>
        <button className="pb-3 pt-2 text-purple-300/70 font-mono text-sm hover:text-purple-300 transition-colors tracking-wider uppercase hover:border-b-2 hover:border-purple-400">
          📊 Analytics
        </button>
        <button className="pb-3 pt-2 text-purple-300/70 font-mono text-sm hover:text-purple-300 transition-colors tracking-wider uppercase hover:border-b-2 hover:border-purple-400">
          ⚙️ Settings
        </button>
        <button className="pb-3 pt-2 text-purple-300/70 font-mono text-sm hover:text-purple-300 transition-colors tracking-wider uppercase hover:border-b-2 hover:border-purple-400">
          📡 Network
        </button>
      </div>
    </nav>
  );
}
