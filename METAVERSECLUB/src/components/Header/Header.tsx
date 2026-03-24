export default function Header() {
  return (
    <header className="relative bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 border-b border-purple-500/30 backdrop-blur-md shadow-lg shadow-purple-500/10">
      {/* Scanline effect */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)'
      }}></div>
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center font-black text-white">VR</div>
          <div>
            <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">MetaverseClub</div>
            <div className="text-xs text-purple-400 font-mono tracking-wider">NEURAL NETWORK</div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <div className="text-xs text-purple-300 font-mono">CONNECTED</div>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-sm text-cyan-400 font-mono font-bold">IMMERSIVE REALITY</div>
            <div className="text-xs text-purple-400 font-mono">Real-time VR Experience</div>
          </div>
        </div>
      </div>
    </header>
  );
}
