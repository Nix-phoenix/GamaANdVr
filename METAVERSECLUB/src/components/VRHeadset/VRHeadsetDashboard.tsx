import { useState } from 'react';
import HeadsetStatus from './HeadsetStatus';
import SimulationControl from './SimulationControl';

interface Player {
  id: string;
  name: string;
  connected: boolean;
  inGame: boolean;
  position: string;
  timePlayed: string;
}

export default function VRHeadsetDashboard() {
  const [connected, setConnected] = useState(false);
  const [simulationState] = useState<'NONE' | 'RUNNING' | 'PAUSED' | 'ERROR'>('NONE');

  const [players] = useState<Player[]>([
    { id: '1', name: 'Phoenix', connected: true, inGame: true, position: 'Main Arena', timePlayed: '2h 45m' },
    { id: '2', name: 'Nova', connected: true, inGame: true, position: 'Training Zone', timePlayed: '1h 30m' },
    { id: '3', name: 'Echo', connected: false, inGame: false, position: 'N/A', timePlayed: '0m' },
    { id: '4', name: 'Nexus', connected: true, inGame: false, position: 'Lobby', timePlayed: '45m' },
  ]);

  const handleConnect = () => {
    setConnected(!connected);
  };

  const stats = [
    { label: 'Active Players', value: players.filter(p => p.connected).length, icon: '👥' },
    { label: 'In Simulation', value: players.filter(p => p.inGame).length, icon: '🎮' },
    { label: 'Uptime', value: '24h', icon: '⚡' },
    { label: 'Latency', value: '12ms', icon: '🔗' },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(0deg,transparent_24%,rgba(102,82,238,.07)_25%,rgba(102,82,238,.07)_26%,transparent_27%,transparent_74%,rgba(102,82,238,.07)_75%,rgba(102,82,238,.07)_76%,transparent_77%,transparent)] bg-[length:50px_50px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        <div className="mb-12 text-center animate-fade-in">
          <div className="inline-block mb-4">
            <div className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/50 backdrop-blur">
              <span className="text-cyan-400 font-mono text-sm">VR METAVERSE DASHBOARD</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 drop-shadow-lg mb-2">
            NEURAL INTERFACE
          </h1>
          <p className="text-purple-300/80 font-mono text-sm tracking-widest">IMMERSIVE REALITY ENGINE v1.0</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 hover:border-cyan-400/60 rounded-lg p-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-cyan-500/10 to-purple-500/10"></div>
              <div className="relative z-10">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-black text-cyan-400 font-mono">{stat.value}</div>
                <div className="text-xs text-purple-300/70 font-mono uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="group lg:col-span-1">
            <div className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-purple-500/30 hover:border-cyan-400/60 rounded-xl p-6 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
              <div className="mb-6 pb-4 border-b border-purple-500/30">
                <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2 font-mono">
                  <span className="text-2xl">📡</span>
                  HEADSET LINK
                </h2>
              </div>
              <HeadsetStatus connected={connected} onToggle={handleConnect} />
            </div>
          </div>

          <div className="group lg:col-span-1">
            <div className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-purple-500/30 hover:border-cyan-400/60 rounded-xl p-6 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl -z-10"></div>
              <div className="mb-6 pb-4 border-b border-purple-500/30">
                <h2 className="text-lg font-bold text-purple-400 flex items-center gap-2 font-mono">
                  <span className="text-2xl">⚙️</span>
                  SIMULATION CORE
                </h2>
              </div>
              <SimulationControl
                data={{
                  connected,
                  experimentState: simulationState,
                  loading: false,
                  error: null,
                }}
              />
            </div>
          </div>

          <div className="group lg:col-span-1">
            <div className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-purple-500/30 hover:border-cyan-400/60 rounded-xl p-6 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl -z-10"></div>
              <div className="mb-6 pb-4 border-b border-purple-500/30">
                <h2 className="text-lg font-bold text-pink-400 flex items-center gap-2 font-mono">
                  <span className="text-2xl">💾</span>
                  SYSTEM STATUS
                </h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-purple-300 font-mono">CPU LOAD</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-[65%] bg-gradient-to-r from-cyan-500 to-purple-500"></div>
                    </div>
                    <span className="text-cyan-400 font-mono text-xs font-bold">65%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-purple-300 font-mono">MEMORY</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-[48%] bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    </div>
                    <span className="text-purple-400 font-mono text-xs font-bold">48%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-purple-300 font-mono">NETWORK</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-[82%] bg-gradient-to-r from-pink-500 to-red-500"></div>
                    </div>
                    <span className="text-pink-400 font-mono text-xs font-bold">82%</span>
                  </div>
                </div>
                <div className="pt-3 mt-3 border-t border-purple-500/20">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-mono">Temperature</span>
                    <span className="text-yellow-400 font-mono font-bold">52°C</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="group">
          <div className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-purple-500/30 hover:border-cyan-400/60 rounded-xl p-6 backdrop-blur-md transition-all duration-300">
            <div className="absolute top-0 left-0 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
            <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2 mb-6 pb-4 border-b border-purple-500/30 font-mono">
              <span className="text-2xl">🌐</span>
              PLAYER NETWORK
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {players.map((player) => (
                <div
                  key={player.id}
                  className={`group/player relative rounded-lg p-4 border transition-all duration-300 font-mono text-sm overflow-hidden ${
                    player.connected
                      ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/40 hover:border-green-400/70 hover:shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                      : 'bg-gradient-to-br from-gray-500/10 to-slate-500/5 border-gray-500/20 hover:border-gray-400/40 opacity-50'
                  }`}
                >
                  {player.connected && (
                    <div className="absolute inset-0 opacity-0 group-hover/player:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-green-500/5 to-transparent"></div>
                  )}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{player.connected ? '🟢' : '🔴'}</span>
                        <span className="font-bold text-cyan-300">{player.name}</span>
                      </div>
                    </div>
                    <div className="space-y-1 text-xs text-purple-300/70">
                      <div>
                        <span className="text-purple-400/60">Status:</span> {player.connected ? 'ONLINE' : 'OFFLINE'}
                      </div>
                      {player.connected && (
                        <>
                          <div>
                            <span className="text-purple-400/60">Location:</span> {player.position}
                          </div>
                          <div>
                            <span className="text-purple-400/60">Session:</span> {player.timePlayed}
                          </div>
                          {player.inGame && (
                            <div className="mt-2 px-2 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded text-yellow-300 text-xs font-bold text-center">
                              SIMULATION
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs font-mono text-purple-400/50 space-y-1">
          <p>NEURAL SYNC LOCKED - RENDERING 144FPS - LATENCY 12MS</p>
          <p>METAVERSE © 2026 - All systems operational</p>
        </div>
      </div>
    </div>
  );
}
