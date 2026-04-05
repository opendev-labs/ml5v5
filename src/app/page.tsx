import React from 'react';
import Link from 'next/link';
import { Shield, Sword, Trophy, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]" />

      <div className="z-10 text-center mb-16 space-y-4">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white uppercase italic">
          ML<span className="text-secondary">5</span>v<span className="text-primary">5</span>
        </h1>
        <p className="text-gray-400 text-xl tracking-widest uppercase">Select Your Destiny</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl px-6 relative z-10">
        {/* Gladiator Side */}
        <Link href="/join" className="group relative">
          <div className="glass h-[500px] flex flex-col items-center justify-center p-8 transition-all duration-500 hover:glow-cyan border-secondary/20 hover:border-secondary group-hover:-translate-y-2 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sword className="w-24 h-24 text-secondary mb-6 group-hover:scale-110 transition-transform duration-500" />
            <h2 className="text-3xl font-bold text-white uppercase mb-4 tracking-wider">Gladiator</h2>
            <p className="text-gray-400 text-center max-w-[280px]">
              Join the fray, conquer the arena, and claim your rewards. Start your journey as a mythic hunter.
            </p>
            <div className="mt-8 px-8 py-3 border border-secondary text-secondary font-bold uppercase tracking-widest group-hover:bg-secondary group-hover:text-background transition-colors">
              Enter Arena
            </div>
            
            {/* Stats/Price Info */}
            <div className="absolute bottom-8 flex gap-4 text-xs tracking-widest text-secondary/60">
              <span>ENTRY: ₹50</span>
              <span>•</span>
              <span>WINNER: ₹60</span>
            </div>
          </div>
        </Link>

        {/* Grandmaster Side */}
        <Link href="/admin/unlock" className="group relative">
          <div className="glass h-[500px] flex flex-col items-center justify-center p-8 transition-all duration-500 hover:glow-purple border-primary/20 hover:border-primary group-hover:-translate-y-2 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Trophy className="w-24 h-24 text-primary mb-6 group-hover:scale-110 transition-transform duration-500" />
            <h2 className="text-3xl font-bold text-white uppercase mb-4 tracking-wider">Grandmaster</h2>
            <p className="text-gray-400 text-center max-w-[280px]">
              Forge the war. Host tournaments, manage legions, and build your gaming empire.
            </p>
            <div className="mt-8 px-8 py-3 border border-primary text-primary font-bold uppercase tracking-widest group-hover:bg-primary group-hover:text-background transition-colors">
              Ascend Now
            </div>

             {/* Stats/Price Info */}
             <div className="absolute bottom-8 flex gap-4 text-xs tracking-widest text-primary/60">
              <span>LICENSE: ₹999</span>
              <span>•</span>
              <span>LIFETIME ACCESS</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Footer Decoration */}
      <div className="mt-20 flex gap-12 text-gray-600 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
        <Users size={32} />
        <Shield size={32} />
        <Trophy size={32} />
      </div>
    </main>
  );
}
