/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  AlertTriangle, 
  Bell, 
  ChevronRight, 
  Cpu, 
  Map as MapIcon, 
  Radio, 
  Shield, 
  TrainFront, 
  TrendingUp, 
  Zap,
  Settings,
  User,
  Search,
  Menu,
  X
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { format } from 'date-fns';
import { useRealTimeMonitoring } from './hooks/useRealTimeMonitoring';

export default function App() {
  const { crossings, activeAlerts, history } = useRealTimeMonitoring();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedCrossing = crossings.find(c => c.id === selectedId) || crossings[0];

  return (
    <div className="min-h-screen bg-rail-bg flex flex-col font-sans overflow-hidden p-3 gap-3">
      {/* Background scanline effect */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="scanline" />
      </div>

      {/* Navigation */}
      <header className="h-14 border border-rail-border px-4 flex items-center justify-between glass rounded-lg z-40 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-rail-danger/20 border border-rail-danger/50 rounded flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-rail-danger animate-pulse" />
          </div>
          <div>
            <h1 className="font-display font-black text-lg tracking-tighter text-white uppercase leading-none">RAILGUARD-BD <span className="text-slate-500 font-normal ml-2">CENTRAL MONITORING</span></h1>
            <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-1">Zone: Dhaka-Mymensingh Corridor | Sector 04-A</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-500">
          <a href="#" className="text-white hover:text-rail-accent transition-colors flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-rail-accent" /> Monitoring
          </a>
          <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
            <MapIcon className="w-3.5 h-3.5" /> Network Map
          </a>
          <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5" /> Analytics
          </a>
        </nav>

        <div className="flex items-center gap-8">
          <div className="hidden lg:block text-right border-r border-slate-700 pr-8">
            <p className="text-[10px] text-slate-500 uppercase font-bold">System Latency</p>
            <p className="text-sm font-mono text-rail-accent">14ms [Nominal]</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase font-bold">Current Time</p>
            <p className="text-lg font-mono text-white leading-none">{format(new Date(), 'HH:mm:ss.SS')}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 overflow-y-auto">
        {/* Left Column: List and Stats */}
        <div className="lg:col-span-3 space-y-3 flex flex-col min-h-0">
          {/* System Status Card */}
          <div className="glass rounded-lg p-3 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">System Health</h2>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-rail-accent rounded-full animate-pulse" />
                <span className="text-[9px] font-mono text-rail-accent uppercase font-bold">Encrypted Link</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-900 border border-rail-border p-2 rounded">
                <p className="text-[9px] font-mono text-slate-500 uppercase mb-0.5">Active Gates</p>
                <p className="text-lg font-display font-black text-white">1,248</p>
              </div>
              <div className="bg-slate-900 border border-rail-border p-2 rounded">
                <p className="text-[9px] font-mono text-slate-500 uppercase mb-0.5">Total Sensors</p>
                <p className="text-lg font-display font-black text-white">8,421</p>
              </div>
            </div>
          </div>

          {/* Crossing List */}
          <div className="glass rounded-lg flex flex-col flex-1 min-h-0">
            <div className="p-3 border-b border-rail-border flex items-center justify-between bg-slate-900/50">
              <h2 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Crossing Registry</h2>
              <Search className="w-3.5 h-3.5 text-slate-600" />
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
              {crossings.map((crossing) => (
                <button
                  key={crossing.id}
                  id={`crossing-btn-${crossing.id}`}
                  onClick={() => setSelectedId(crossing.id)}
                  className={`w-full text-left p-3 rounded border transition-all duration-200 group ${
                    selectedId === crossing.id 
                      ? 'bg-slate-800 border-slate-600 shadow-xl' 
                      : 'border-transparent hover:bg-slate-800/30'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${
                      selectedId === crossing.id ? 'bg-rail-accent text-black font-bold' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {crossing.id}
                    </span>
                    {crossing.status === 'DANGER' && (
                      <AlertTriangle className={`w-3.5 h-3.5 text-rail-danger animate-bounce`} />
                    )}
                  </div>
                  <h3 className={`font-bold text-xs uppercase tracking-tight mb-1 ${selectedId === crossing.id ? 'text-white' : 'text-slate-400'}`}>
                    {crossing.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      crossing.status === 'SAFE' ? 'bg-rail-accent' :
                      crossing.status === 'WARNING' ? 'bg-rail-warning' :
                      'bg-rail-danger'
                    }`} />
                    <span className="text-[10px] font-mono uppercase text-slate-500">
                      {crossing.status} // {crossing.gateStatus}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="p-3 bg-slate-900 border-t border-rail-border">
              <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 rounded text-[10px] font-bold uppercase transition-colors text-slate-400">View Full Registry</button>
            </div>
          </div>
        </div>

        {/* Center Column: Live Monitor */}
        <div className="lg:col-span-6 space-y-3 flex flex-col">
          {/* Main Visualizer */}
          <div className="glass rounded-lg overflow-hidden relative flex-1 flex flex-col min-h-0">
            <div className="p-3 border-b border-rail-border flex justify-between items-center bg-slate-900/50 shrink-0">
              <h2 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Physical Security Overlay • {selectedCrossing.id}</h2>
              <div className="flex gap-4 text-[10px] font-mono">
                <span className={selectedCrossing.gateStatus === 'CLOSED' ? 'text-rail-accent' : 'text-slate-500'}>
                  ● Gate: {selectedCrossing.gateStatus}
                </span>
                <span className="text-rail-accent font-bold">● Lidar: ACTIVE</span>
              </div>
            </div>
            
            <div className="flex-1 bg-black/40 relative overflow-hidden flex flex-col">
              {/* UI Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10 pointer-events-none">
                <div className="flex justify-between items-start">
                  <div className="bg-slate-900/90 p-4 rounded border border-slate-700 shadow-2xl">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-rail-danger animate-pulse" />
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Sensor Hub 04A // Live</span>
                    </div>
                    <h3 className="text-xl font-display font-black text-white uppercase tracking-tight">{selectedCrossing.name}</h3>
                    <p className="text-slate-500 text-[10px] font-mono mt-1">COORD: {selectedCrossing.location.lat.toFixed(4)}N / {selectedCrossing.location.lng.toFixed(4)}E</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-900/90 px-4 py-3 rounded border border-slate-700 shadow-xl flex flex-col items-center">
                      <p className="text-[9px] font-mono text-slate-500 uppercase mb-1 font-bold">Integrity</p>
                      <p className="text-xl font-display font-black text-rail-accent">99.2%</p>
                    </div>
                    <div className="bg-slate-900/90 px-4 py-3 rounded border border-slate-700 shadow-xl flex flex-col items-center">
                      <p className="text-[9px] font-mono text-slate-500 uppercase mb-1 font-bold">Sensors</p>
                      <p className="text-xl font-display font-black text-white">42/42</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center flex-col items-center gap-6">
                    <AnimatePresence mode="wait">
                      {selectedCrossing.status === 'DANGER' ? (
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.9, opacity: 0 }}
                          className="bg-rail-danger/10 border border-rail-danger p-8 rounded-lg backdrop-blur-xl flex flex-col items-center gap-2"
                        >
                          <AlertTriangle className="w-10 h-10 text-rail-danger animate-pulse" />
                          <h2 className="text-3xl font-display font-black text-white uppercase tracking-tighter italic">Critical Collision Alert</h2>
                          <div className="h-[1px] w-full bg-rail-danger/30 my-2" />
                          <p className="font-mono text-lg text-rail-danger font-bold">ETA: T-MINUS 42 SEC</p>
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.9, opacity: 0 }}
                          className="bg-rail-accent/5 border border-rail-accent/30 p-8 rounded-lg backdrop-blur-xl flex flex-col items-center gap-2"
                        >
                          <Shield className="w-10 h-10 text-rail-accent" />
                          <h2 className="text-2xl font-display font-bold text-white tracking-tight uppercase">Segment Secured</h2>
                          <p className="font-mono text-rail-accent text-[10px] uppercase font-bold">Barrier Status: Locked</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                </div>

                <div className="flex justify-between items-end">
                   <div className="flex gap-2">
                      <div className="bg-black/80 px-3 py-1.5 rounded border border-slate-700 font-mono text-[9px] flex items-center gap-2">
                        <span className="text-slate-500 uppercase">Seismic:</span>
                        <span className={selectedCrossing.status === 'DANGER' ? 'text-rail-danger' : 'text-rail-accent'}>
                          {(Math.random() * 20 + (selectedCrossing.status === 'DANGER' ? 60 : 5)).toFixed(1)}Hz
                        </span>
                      </div>
                      <div className="bg-black/80 px-3 py-1.5 rounded border border-slate-700 font-mono text-[9px] flex items-center gap-2">
                        <span className="text-slate-500 uppercase">dbLVL:</span>
                        <span className="text-white">{(Math.random() * 10 + 40).toFixed(1)}</span>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="font-mono text-[10px] text-slate-500 font-bold uppercase">System Auth: B-RAIL-04A</p>
                   </div>
                </div>
              </div>

              {/* Grid Background */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
            </div>
          </div>

          <div className="h-24 bg-rail-danger/10 border border-rail-danger/30 rounded-lg p-3 flex flex-col gap-1 shrink-0">
            <div className="flex justify-between text-[10px] uppercase font-bold text-rail-danger">
              <span>Active Network Warnings</span>
              <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-rail-danger rounded-full animate-ping" /> Priority 1</span>
            </div>
            <div className="flex-grow overflow-y-auto font-mono text-[11px] leading-relaxed">
              {activeAlerts.length > 0 ? (
                activeAlerts.map((id, idx) => {
                  const c = crossings.find(cr => cr.id === id);
                  return (
                    <p key={`${id}-${idx}`} className="text-rail-danger">
                      [{format(new Date(), 'HH:mm:ss')}] CRITICAL: Unauthorized movement detected at {c?.name}. Emergency protocols engaged.
                    </p>
                  );
                })
              ) : (
                <p className="text-slate-500 italic">No active critical warnings. Monitoring status nominal.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Diagnostics & Video */}
        <div className="lg:col-span-3 space-y-3 flex flex-col min-h-0">
          {/* AI Analysis Card */}
          <div className="glass rounded-lg p-4 relative overflow-hidden bg-slate-900 border-slate-700">
             <div className="absolute top-0 right-0 p-2 opacity-10">
                <Cpu className="text-rail-accent w-12 h-12" />
             </div>
             <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2 font-bold">
               <Zap className="w-3 h-3 text-rail-accent fill-rail-accent" /> AI Risk Forecast
             </h3>
             <p className="text-[11px] font-medium mb-4 leading-relaxed italic text-slate-300">
               "Current congestion at {selectedCrossing.name} indicates a 
               <span className="text-rail-accent mx-1 font-bold">12% elevated risk</span> 
               profile for technical failure due to harmonic vibration resonance."
             </p>
             <div className="space-y-2 pt-2 border-t border-slate-800">
               <div className="flex justify-between items-center text-[9px] uppercase font-bold">
                 <span className="text-slate-500">Confidence Score</span>
                 <span className="text-white font-mono">94%</span>
               </div>
               <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '94%' }}
                   className="h-full bg-rail-accent" 
                  />
               </div>
             </div>
          </div>

          {/* Diagnostic Feed 1 */}
          <div className="h-32 bg-black border border-slate-800 rounded-lg relative overflow-hidden shrink-0">
            <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 rounded text-[9px] font-mono text-white z-10 font-bold tracking-widest uppercase">Cam-01 // South Gate</div>
            <div className="w-full h-full flex flex-col items-center justify-center opacity-30 bg-slate-900/50">
               <Radio className="w-6 h-6 text-slate-700 animate-pulse" />
               <span className="text-[9px] font-mono mt-2 tracking-widest text-slate-700 uppercase">Encrypted Feed</span>
            </div>
          </div>

          {/* Diagnostic Feed 2 */}
          <div className="h-32 bg-black border border-slate-800 rounded-lg relative overflow-hidden shrink-0">
            <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 rounded text-[9px] font-mono text-white z-10 font-bold tracking-widest uppercase">Cam-02 // Track NW</div>
            <div className="w-full h-full flex flex-col items-center justify-center opacity-30 bg-slate-900/50">
               <Radio className="w-6 h-6 text-slate-700 animate-pulse" />
               <span className="text-[9px] font-mono mt-2 tracking-widest text-slate-700 uppercase">Encrypted Feed</span>
            </div>
          </div>

          {/* Crossing Health Stats */}
          <div className="flex-1 glass rounded-lg p-4 flex flex-col min-h-0">
            <h2 className="text-[10px] font-bold uppercase text-slate-500 mb-4 tracking-widest">Component Diagnostics</h2>
            <div className="space-y-4 flex-1 overflow-y-auto pr-2">
              <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-tight">Barrier System</span>
                <span className="text-[10px] text-rail-accent font-mono font-bold uppercase">Nominal</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-tight">Lidar Array</span>
                <span className="text-[10px] text-rail-accent font-mono font-bold uppercase">Ready</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-tight">Comm Link</span>
                <span className="text-[10px] text-rail-warning font-mono font-bold uppercase text-right">Retry (4ms)</span>
              </div>
              
              <div className="pt-4 border-t border-slate-800 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[9px] uppercase font-bold">
                    <span className="text-slate-500">Backup UPS</span>
                    <span className="text-white font-mono">94.2%</span>
                  </div>
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-rail-accent w-[94%]" />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[9px] uppercase font-bold">
                    <span className="text-slate-500">Thermal Index</span>
                    <span className="text-white font-mono">32°C</span>
                  </div>
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-rail-accent w-[32%]" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
               <button className="w-full py-2 bg-rail-danger hover:bg-red-700 text-white text-[10px] font-bold rounded uppercase transition-colors shadow-lg shadow-red-900/20">Emergency Halt</button>
               <button className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white text-[10px] font-bold rounded uppercase transition-colors">Broadcast Siren</button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Status Bar */}
      <footer className="h-10 bg-[#1A1D24] border border-rail-border rounded-lg flex items-center px-4 justify-between shrink-0">
        <div className="flex gap-8 items-center">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-rail-accent" />
            <span className="text-[9px] font-mono text-rail-accent uppercase font-bold py-1 px-2 bg-rail-accent/10 rounded">Mainframe Online</span>
          </div>
          <div className="flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">Network: TLS 1.3 Secure Link</span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
           <span className="text-[9px] font-mono text-slate-600 uppercase font-bold">Authority: Bangladesh Railway Safety Board</span>
           <div className="h-4 w-[1px] bg-slate-800" />
           <span className="text-[9px] font-mono text-slate-500">SEC-42 REV: 2.0.41</span>
        </div>
      </footer>
    </div>
  );
}
