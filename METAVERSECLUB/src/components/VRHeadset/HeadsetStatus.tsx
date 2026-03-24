interface HeadsetStatusProps {
  connected: boolean;
  onToggle: () => void;
}

export default function HeadsetStatus({ connected, onToggle }: HeadsetStatusProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></span>
          <span className="text-sm text-purple-300 font-mono uppercase tracking-wider">Link Status</span>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${
          connected 
            ? 'bg-gradient-to-r from-green-500/30 to-emerald-500/20 text-green-300 border border-green-500/50' 
            : 'bg-gradient-to-r from-red-500/30 to-pink-500/20 text-red-300 border border-red-500/50'
        }`}>
          {connected ? '● LINKED' : '◯ UNLINKED'}
        </span>
      </div>

      <div className="space-y-3 pb-4 border-b border-purple-500/20">
        <div className="flex justify-between items-center text-sm">
          <span className="text-purple-400/70 font-mono text-xs">DEVICE</span>
          <span className="font-mono text-cyan-300 text-xs font-bold">Meta Quest 3</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-purple-400/70 font-mono text-xs">PORT</span>
          <span className="font-mono text-purple-300 text-xs font-bold">8080</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-purple-400/70 font-mono text-xs">SIGNAL</span>
          <span className={`font-mono text-xs font-bold ${
            connected ? 'text-green-400' : 'text-red-400'
          }`}>
            {connected ? '═══ STRONG' : '─ ─ WEAK'}
          </span>
        </div>
        {connected && (
          <div className="flex justify-between items-center text-sm">
            <span className="text-purple-400/70 font-mono text-xs">LATENCY</span>
            <span className="font-mono text-yellow-400 text-xs font-bold">12ms</span>
          </div>
        )}
      </div>

      <button 
        onClick={onToggle}
        className={`w-full py-3 px-4 rounded-lg font-mono font-bold text-xs transition-all duration-300 uppercase tracking-wider border ${
          connected 
            ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white border-red-400 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:from-red-600 hover:to-pink-600' 
            : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:from-cyan-600 hover:to-purple-600'
        }`}
      >
        {connected ? '⏻ DISCONNECT LINK' : '⏼ CONNECT LINK'}
      </button>
    </div>
  );
}
