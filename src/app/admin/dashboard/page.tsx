import React from 'react';
import { Shield, Users, Trophy, DollarSign, Plus } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background text-white p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter uppercase italic flex items-center gap-3">
            <Shield className="text-primary" size={32} />
            Command <span className="text-primary">Center</span>
          </h1>
          <p className="text-gray-400 mt-1 uppercase tracking-widest text-xs">Organizer Dashboard v1.0</p>
        </div>
        <div className="flex gap-4">
          <div className="glass px-6 py-3 flex items-center gap-3 border-primary/30">
            <DollarSign className="text-accent" size={20} />
            <div>
              <p className="text-[10px] uppercase text-gray-500">Total Profit</p>
              <p className="font-bold text-xl">₹24,500</p>
            </div>
          </div>
          <button className="bg-primary hover:bg-primary/80 px-6 py-3 rounded-lg font-bold uppercase tracking-wider flex items-center gap-2 transition-all glow-purple">
            <Plus size={20} />
            New Match
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Active Matches', value: '12', icon: Users, color: 'text-secondary' },
          { label: 'Pending Verification', value: '4', icon: Shield, color: 'text-primary' },
          { label: 'Total Tournaments', value: '156', icon: Trophy, color: 'text-accent' },
          { label: 'Successful Payouts', value: '780', icon: DollarSign, color: 'text-green-500' },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 border-white/5 hover:border-white/10 transition-colors">
            <stat.icon className={`${stat.color} mb-4`} size={24} />
            <p className="text-gray-500 uppercase text-xs tracking-widest">{stat.label}</p>
            <p className="text-3xl font-bold mt-1 tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Matches List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold uppercase tracking-widest mb-6 border-l-4 border-primary pl-4">Live Tournaments</h2>
          {[1, 2, 3].map((m) => (
            <div key={m} className="glass p-6 border-white/5 flex justify-between items-center hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center border border-white/10">
                  <span className="text-2xl font-bold">#{m}</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg uppercase">The Midnight Realm</h3>
                  <div className="flex gap-4 text-xs text-secondary mt-1">
                    <span>ENTRY: ₹50</span>
                    <span>•</span>
                    <span>POOL: ₹500</span>
                    <span>•</span>
                    <span>PLAYERS: 8/10</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 text-xs font-bold uppercase border border-gray-700 hover:border-gray-500 rounded transition-colors">Manage</button>
                <button className="px-4 py-2 text-xs font-bold uppercase bg-secondary/10 text-secondary hover:bg-secondary/20 rounded transition-colors">View Lobbby</button>
              </div>
            </div>
          ))}
        </div>

        {/* Payout Queue */}
        <div className="space-y-6">
           <h2 className="text-xl font-bold uppercase tracking-widest mb-6 border-l-4 border-accent pl-4">Payout queue</h2>
           {[1, 2].map((p) => (
             <div key={p} className="glass p-6 border-white/5 space-y-4">
                <div className="flex justify-between items-start">
                   <div>
                     <p className="text-xs text-gray-500 uppercase tracking-tighter">Match ID: #ML-29{p}</p>
                     <p className="font-bold text-green-500">WINNER: TEAM BLUE</p>
                   </div>
                   <span className="bg-accent/10 text-accent text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-widest">Awaiting Proof</span>
                </div>
                <div className="w-full h-32 bg-gray-900 rounded border border-white/5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-800 transition-colors">
                   <Plus className="text-gray-600" />
                   <span className="text-[10px] uppercase text-gray-600">Upload Result Screenshot</span>
                </div>
                <button className="w-full bg-accent text-background font-bold py-3 uppercase tracking-widest text-sm hover:opacity-90 transition-opacity">
                  Verify & Payout
                </button>
             </div>
           ))}
        </div>
      </div>
    </div>
  )
}
