import React from 'react';
import { Shield, Lock, CreditCard, ChevronRight } from 'lucide-react';

export default function UnlockAdmin() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col items-center justify-center p-6">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      
      <div className="glass max-w-lg w-full p-10 border-primary/30 relative z-10 glow-purple">
        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/40">
          <Lock className="text-primary" size={36} />
        </div>
        
        <h1 className="text-4xl font-extrabold text-center uppercase tracking-tighter italic mb-4">
          Sovereign <span className="text-primary">Access</span>
        </h1>
        <p className="text-gray-400 text-center mb-8 uppercase tracking-widest text-xs">
          Unlock the Grandmaster Command Center
        </p>

        <div className="space-y-6 mb-10">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-white/5 rounded"><Shield className="text-primary" size={18} /></div>
            <div>
              <p className="font-bold uppercase text-sm">Host Unlimited Tournaments</p>
              <p className="text-xs text-gray-500">Create matches, set entry fees, and manage lobbies.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-2 bg-white/5 rounded"><CreditCard className="text-primary" size={18} /></div>
            <div>
              <p className="font-bold uppercase text-sm">Earn 70% Platform Royalties</p>
              <p className="text-xs text-gray-500">Take a massive cut of every match fee automatically.</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 p-6 rounded-lg border border-white/10 mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 uppercase text-[10px] tracking-widest">One-time License</span>
            <span className="text-xs font-bold text-primary italic uppercase">Best Value</span>
          </div>
          <p className="text-4xl font-bold italic tracking-tighter">₹999.00</p>
        </div>

        <button className="w-full py-4 bg-primary text-white font-black uppercase tracking-[0.2em] italic text-lg hover:scale-[1.02] active:scale-[0.98] transition-all glow-purple">
          Unlock Command Center
        </button>

        <p className="text-center text-[10px] text-gray-600 uppercase mt-6 tracking-widest flex items-center justify-center gap-2">
          Secure Payment via Razorpay <ChevronRight size={10} />
        </p>
      </div>

      <button className="mt-8 text-gray-500 uppercase text-xs tracking-widest hover:text-white transition-colors">
        Return to Nexus
      </button>
    </div>
  )
}
