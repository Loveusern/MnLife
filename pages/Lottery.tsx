
import React, { useState } from 'react';
import { ArrowLeft, Trophy, Sparkles, Dices, Gift, History } from 'lucide-react';
import { Language, User } from '../types';

interface LotteryProps {
  onBack: () => void;
  lang: Language;
  user: User;
  updateUser: (updates: Partial<User>) => void;
  onNotify: (msg: string, type: any) => void;
}

const Lottery: React.FC<LotteryProps> = ({ onBack, lang, user, updateUser, onNotify }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const dict = {
    EN: {
      title: 'LUCKY DRAW',
      subtitle: 'Spin & Win Rewards',
      spin: 'SPIN NOW',
      cost: 'Cost: ৳50 / Spin',
      win: 'You Won',
      tryAgain: 'Try Again',
      insufficient: 'Insufficient Balance',
      history: 'Recent Winners'
    },
    BN: {
      title: 'লাকি ড্র',
      subtitle: 'স্পিন করুন এবং জিতুন',
      spin: 'স্পিন করুন',
      cost: 'খরচ: ৳৫০ / স্পিন',
      win: 'আপনি জিতেছেন',
      tryAgain: 'আবার চেষ্টা করুন',
      insufficient: 'পর্যাপ্ত ব্যালেন্স নেই',
      history: 'সাম্প্রতিক বিজয়ী'
    }
  };

  const prizes = [
    { label: '৳10', value: 10, color: '#3b82f6' },
    { label: '৳50', value: 50, color: '#06b6d4' },
    { label: '৳0', value: 0, color: '#1e293b' },
    { label: '৳100', value: 100, color: '#8b5cf6' },
    { label: '৳20', value: 20, color: '#10b981' },
    { label: '৳500', value: 500, color: '#f59e0b' },
  ];

  const handleSpin = () => {
    if (user.balance < 50) {
      onNotify(dict[lang].insufficient, 'ERROR');
      return;
    }

    setIsSpinning(true);
    // Deduct cost immediately
    const newBalance = user.balance - 50;
    updateUser({ balance: newBalance });

    // Calculate result
    const random = Math.random();
    let selectedIndex = 2; // Default to 0 (Try Again) - index 2 in array
    
    // Simple probability distribution
    if (random < 0.01) selectedIndex = 5; // 1% for 500
    else if (random < 0.05) selectedIndex = 3; // 4% for 100
    else if (random < 0.20) selectedIndex = 1; // 15% for 50
    else if (random < 0.50) selectedIndex = 4; // 30% for 20
    else if (random < 0.80) selectedIndex = 0; // 30% for 10
    else selectedIndex = 2; // 20% for 0

    // Calculate rotation: 
    const segmentAngle = 360 / prizes.length;
    // Add extra rotations (5 to 10 full spins)
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 5));
    // Target rotation to land on the item. 
    // We rotate backwards relative to the pointer at top
    const targetAngle = extraSpins + (360 - (selectedIndex * segmentAngle));
    
    setRotation(targetAngle);

    setTimeout(() => {
      setIsSpinning(false);
      const prize = prizes[selectedIndex];
      if (prize.value > 0) {
        updateUser({ 
          balance: newBalance + prize.value,
          totalEarnings: user.totalEarnings + prize.value 
        });
        onNotify(`${dict[lang].win} ${prize.label}`, 'SUCCESS');
      } else {
        onNotify(dict[lang].tryAgain, 'INFO');
      }
    }, 3000); // 3s animation duration
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300 flex flex-col items-center">
      <div className="w-full flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase tracking-widest leading-none">{dict[lang].title}</h2>
          <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">{dict[lang].subtitle}</p>
        </div>
      </div>

      <div className="relative w-72 h-72 mb-10">
        {/* Pointer */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <div className="w-8 h-8 bg-white rotate-45 transform origin-center shadow-xl border-4 border-blue-600 rounded-sm"></div>
        </div>

        {/* Wheel */}
        <div 
          className="w-full h-full rounded-full border-4 border-blue-500/30 relative overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.2)] transition-transform duration-[3000ms] cubic-bezier(0.2, 0.8, 0.2, 1)"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {prizes.map((prize, i) => (
            <div 
              key={i}
              className="absolute w-full h-full top-0 left-0"
              style={{ 
                transform: `rotate(${i * 60}deg)`,
                transformOrigin: '50% 50%'
              }}
            >
              <div 
                className="w-[1px] h-1/2 bg-blue-500/20 absolute left-1/2 top-0 origin-bottom"
              ></div>
              <div 
                className="absolute top-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
                style={{ transform: `rotate(0deg)` }}
              >
                <span className="text-xs font-black uppercase tracking-widest" style={{ color: prize.color }}>{prize.label}</span>
              </div>
            </div>
          ))}
          {/* Center Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-slate-950 rounded-full border-4 border-blue-500 flex items-center justify-center shadow-xl z-10">
            <Trophy className="w-6 h-6 text-yellow-500" />
          </div>
        </div>
      </div>

      <button 
        onClick={handleSpin}
        disabled={isSpinning}
        className={`bg-gradient-to-r from-blue-600 to-cyan-600 px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest text-white shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all ${isSpinning ? 'opacity-50 scale-95' : 'active:scale-90 hover:scale-105'}`}
      >
        {isSpinning ? '...' : dict[lang].spin}
      </button>
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-4">{dict[lang].cost}</p>

      {/* Recent Winners Ticker (Mock) */}
      <div className="mt-12 w-full glass p-4 rounded-2xl border border-blue-500/10">
        <div className="flex items-center space-x-2 mb-3">
          <History className="w-4 h-4 text-slate-500" />
          <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-500">{dict[lang].history}</h3>
        </div>
        <div className="space-y-2">
          {[1,2,3].map((_, i) => (
            <div key={i} className="flex justify-between items-center text-[10px] font-bold">
              <span className="text-slate-400">User {Math.floor(1000 + Math.random()*9000)}***</span>
              <span className="text-emerald-500">Won ৳{prizes[Math.floor(Math.random()*prizes.length)].value || 50}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lottery;
