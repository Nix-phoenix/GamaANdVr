import { useState } from 'react';

interface SimulationData {
  connected: boolean;
  experimentState: string;
  loading: boolean;
  error: string | null;
}

interface SimulationControlProps {
  data: SimulationData;
}

export default function SimulationControl({ data }: SimulationControlProps) {
  const [loading, setLoading] = useState(false);

  const handleAction = async (action: string) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/simulation/${action}`, {
        method: 'POST'
      });
      if (response.ok) {
        console.log(`${action} successful`);
      }
    } catch (error) {
      console.error(`Failed to ${action}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case 'RUNNING':
        return 'bg-gradient-to-r from-green-500/30 to-emerald-500/20 text-green-300 border border-green-500/50';
      case 'PAUSED':
        return 'bg-gradient-to-r from-yellow-500/30 to-orange-500/20 text-yellow-300 border border-yellow-500/50';
      case 'NONE':
        return 'bg-gradient-to-r from-gray-500/30 to-slate-500/20 text-gray-300 border border-gray-500/50';
      case 'ERROR':
        return 'bg-gradient-to-r from-red-500/30 to-pink-500/20 text-red-300 border border-red-500/50';
      default:
        return 'bg-gradient-to-r from-purple-500/30 to-pink-500/20 text-purple-300 border border-purple-500/50';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></span>
          <span className="text-sm text-purple-300 font-mono uppercase tracking-wider">Core Status</span>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${
          data.connected
            ? 'bg-gradient-to-r from-cyan-500/30 to-blue-500/20 text-cyan-300 border border-cyan-500/50'
            : 'bg-gradient-to-r from-red-500/30 to-pink-500/20 text-red-300 border border-red-500/50'
        }`}>
          {data.connected ? '◆ ACTIVE' : '◇ INACTIVE'}
        </span>
      </div>

      <div className="pb-4 border-b border-purple-500/20">
        <div className="text-xs text-purple-400 font-mono mb-2 uppercase tracking-wider">Simulation State</div>
        <div className={`inline-block px-4 py-2 rounded-lg font-mono font-bold text-xs uppercase tracking-wider ${getStateColor(data.experimentState)}`}>
          ▶ {data.experimentState}
        </div>
      </div>

      {data.loading && (
        <div className="p-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/40 rounded text-blue-300 text-xs font-mono animate-pulse">
          ⟳ PROCESSING...
        </div>
      )}

      {data.error && (
        <div className="p-3 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/40 rounded text-red-300 text-xs font-mono">
          ✕ ERROR: {data.error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => handleAction('launch')}
          disabled={loading || data.experimentState === 'RUNNING'}
          className="py-3 px-3 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-lg text-xs font-mono font-bold hover:shadow-[0_0_15px_rgba(34,197,94,0.4)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 uppercase border border-green-400/50 hover:border-green-300"
        >
          ▶▶ LAUNCH
        </button>
        <button
          onClick={() => handleAction('pause')}
          disabled={loading || data.experimentState !== 'RUNNING'}
          className="py-3 px-3 bg-gradient-to-br from-yellow-500 to-orange-600 text-white rounded-lg text-xs font-mono font-bold hover:shadow-[0_0_15px_rgba(234,179,8,0.4)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 uppercase border border-yellow-400/50 hover:border-yellow-300"
        >
          ⏸ PAUSE
        </button>
        <button
          onClick={() => handleAction('resume')}
          disabled={loading || data.experimentState !== 'PAUSED'}
          className="py-3 px-3 bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-lg text-xs font-mono font-bold hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 uppercase border border-cyan-400/50 hover:border-cyan-300"
        >
          ▶ RESUME
        </button>
        <button
          onClick={() => handleAction('stop')}
          disabled={loading || data.experimentState === 'NONE'}
          className="py-3 px-3 bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-lg text-xs font-mono font-bold hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 uppercase border border-red-400/50 hover:border-red-300"
        >
          ⏹ STOP
        </button>
      </div>

      <div className="text-xs text-purple-400/60 space-y-1 pt-3 border-t border-purple-500/10 font-mono">
        <div>[ Server: localhost:3001 ]</div>
        <div>[ GAMA: localhost:1000 ]</div>
      </div>
    </div>
  );
}
