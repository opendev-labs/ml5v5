import React from 'react';
import { Users, Info, Shield, Sword, AlertCircle } from 'lucide-react';

export default function LobbyPage() {
  return (
    <div className="min-h-screen bg-background text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-5xl font-extrabold tracking-tighter uppercase italic leading-none">
              The <span className="text-secondary">Midnight</span> Realm
            </h1>
            <div className="flex items-center gap-4 mt-3">
              <span className="bg-secondary/10 text-secondary text-xs px-3 py-1 rounded font-bold uppercase tracking-widest border border-secondary/20">Active Lobby</span>
              <span className="text-gray-500 text-sm flex items-center gap-1">
                <Users size={14} /> 8 / 10 Players Joined
              </span>
            </div>
          </div>
          <div className="text-right">
             <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Entry Fee</p>
             <p className="text-3xl font-bold text-accent">₹50.00</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
          {/* Vs Divider */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 bg-background border-2 border-white/10 rounded-full items-center justify-center italic font-bold text-2xl text-gray-600">
            VS
          </div>

          {/* Blue Team (Gladiators) */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold uppercase flex items-center gap-3 text-secondary italic">
              <Shield size={24} /> Blue Team
            </h2>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`glass p-4 border-secondary/10 flex items-center justify-between ${i > 4 ? 'opacity-20' : ''}`}>
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-secondary/20 rounded border border-secondary/30 flex items-center justify-center">
                        <Users size={20} className="text-secondary" />
                      </div>
                      <div>
                        <p className="font-bold uppercase tracking-wider">{i <= 4 ? `Hunter_00${i}` : 'Waiting...'}</p>
                        <p className="text-[10px] text-gray-500 uppercase">Rank: Mythic Immortal</p>
                      </div>
                   </div>
                   {i <= 4 && <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Ready</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Red Team (Shadows) */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold uppercase flex items-center gap-3 text-primary italic text-right justify-end">
              Red Team <Sword size={24} />
            </h2>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`glass p-4 border-primary/10 flex items-center justify-between flex-row-reverse ${i > 4 ? 'opacity-20' : ''}`}>
                   <div className="flex items-center gap-4 flex-row-reverse">
                      <div className="w-10 h-10 bg-primary/20 rounded border border-primary/30 flex items-center justify-center">
                        <Users size={20} className="text-primary" />
                      </div>
                      <div className="text-right">
                        <p className="font-bold uppercase tracking-wider text-primary">{i <= 4 ? `Shadow_X_0${i}` : 'Waiting...'}</p>
                        <p className="text-[10px] text-gray-500 uppercase">Rank: Glory</p>
                      </div>
                   </div>
                   {i <= 4 && <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Ready</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-16 glass p-8 border-accent/20 flex flex-col md:flex-row justify-between items-center gap-6 glow-cyan">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-gray-500 tracking-widest">Prize Pool</span>
              <span className="text-2xl font-bold text-accent">₹300.00 TO WINNERS</span>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div className="flex items-center gap-2 text-gray-400 text-sm italic">
               <AlertCircle size={16} /> Maximize your team effort for glory.
            </div>
          </div>
          <button className="w-full md:w-auto px-12 py-4 bg-secondary text-background font-black uppercase tracking-tighter italic text-xl hover:scale-105 transition-transform">
             Confirm Entry (₹50)
          </button>
        </div>
      </div>
    </div>
  )
}
