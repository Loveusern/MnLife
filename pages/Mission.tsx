
import React, { useState } from 'react';
import { ArrowLeft, Trophy, Zap, Users, Car, Bike, Home } from 'lucide-react';
import { Language, User } from '../types';

interface MissionProps {
  onBack: () => void;
  lang: Language;
  user: User;
  updateUser: (updates: Partial<User>) => void;
  onNotify: (msg: string, type: 'SUCCESS' | 'ERROR' | 'INFO' | 'WARNING') => void;
}

const Mission: React.FC<MissionProps> = ({ onBack, lang, user, updateUser, onNotify }) => {
  const [claimedMissions, setClaimedMissions] = useState<string[]>(() => {
    const saved = localStorage.getItem('hnylf_claimed_missions');
    return saved ? JSON.parse(saved) : [];
  });

  const dict = {
    EN: {
      title: 'ELITE MISSIONS',
      subtitle: 'Premium Milestones',
      claim: 'CLAIM',
      claimed: 'CLAIMED',
      prog: 'P:',
      daily: 'Daily Active',
      staff: 'Staff Recruitment',
      staffDesc: 'Invite 5 Staff members.',
      bike: 'R15 Sport Bike',
      bikeDesc: 'Reach Manager Rank + Team 20.',
      car: 'Premium Sedan',
      carDesc: 'Reach Director Rank + Team 50.',
      home: 'Dream Home',
      homeDesc: 'Reach CEO Rank + Team 100.',
      success: 'Reward Authenticated!'
    },
    BN: {
      title: 'এলিট মিশন',
      subtitle: 'প্রিমিয়াম লক্ষ্যসমূহ',
      claim: 'পুরস্কার নিন',
      claimed: 'গৃহীত',
      prog: 'অগ্রগতি:',
      daily: 'দৈনিক সক্রিয়',
      staff: 'স্টাফ রিক্রুটমেন্ট',
      staffDesc: '৫ জন স্টাফ মেম্বার যোগ দিন।',
      bike: 'R15 স্পোর্ট বাইক',
      bikeDesc: 'ম্যানেজার র‍্যাঙ্ক + ২০ জন মেম্বার।',
      car: 'লাক্সারি কার',
      carDesc: 'ডাইরেক্টর র‍্যাঙ্ক + ৫০ জন মেম্বার।',
      home: 'বিলাসবহুল বাড়ি',
      homeDesc: 'সিইও র‍্যাঙ্ক + ১০০ জন মেম্বার।',
      success: 'পুরস্কার যোগ হয়েছে!'
    }
  };

  const missions = [
    { id: 'daily', title: dict[lang].daily, reward: 5, icon: Zap, req: 1, curr: 1, col: 'blue' },
    { 
      id: 'staff_special', 
      title: dict[lang].staff, 
      reward: 5000, 
      icon: Users, 
      req: 5, 
      curr: user.vipTeamCount >= 5 ? 5 : user.vipTeamCount, 
      extra: user.vipLevel !== 'INTERN', 
      col: 'blue', 
      prem: true 
    },
    { 
      id: 'r15_bike', 
      title: dict[lang].bike, 
      reward: 150000, 
      icon: Bike, 
      req: 20, 
      curr: user.teamCount, 
      extra: ['MANAGER', 'DIRECTOR', 'CEO'].includes(user.vipLevel), 
      col: 'cyan', 
      prem: true 
    },
    { 
      id: 'sedan_car', 
      title: dict[lang].car, 
      reward: 500000, 
      icon: Car, 
      req: 50, 
      curr: user.teamCount, 
      extra: ['DIRECTOR', 'CEO'].includes(user.vipLevel), 
      col: 'blue', 
      prem: true 
    },
    { 
      id: 'dream_home', 
      title: dict[lang].home, 
      reward: 2000000, 
      icon: Home, 
      req: 100, 
      curr: user.teamCount, 
      extra: user.vipLevel === 'CEO', 
      col: 'emerald', 
      prem: true 
    }
  ];

  const handleClaim = (id: string, amount: number) => {
    if (claimedMissions.includes(id)) return;
    updateUser({ balance: user.balance + amount, totalEarnings: user.totalEarnings + amount });
    const newClaimed = [...claimedMissions, id];
    setClaimedMissions(newClaimed);
    localStorage.setItem('hnylf_claimed_missions', JSON.stringify(newClaimed));
    onNotify(dict[lang].success, 'SUCCESS');
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 galaxy-bg animate-in slide-in-from-right duration-500 overflow-y-auto pb-24">
      <div className="flex items-center space-x-3 mb-6 bg-slate-950/40 p-3 rounded-2xl border border-blue-500/10 backdrop-blur-xl sticky top-0 z-20">
        <button onClick={onBack} className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 shadow-lg">
          <ArrowLeft className="w-4 h-4 text-blue-500" />
        </button>
        <div>
          <h2 className="text-[12px] font-black uppercase tracking-tight leading-none">{dict[lang].title}</h2>
          <p className="text-[8px] font-bold text-blue-500 uppercase tracking-widest mt-1">{dict[lang].subtitle}</p>
        </div>
      </div>

      <div className="flex flex-col space-y-2">
        {missions.map((m) => {
          const isClaimed = claimedMissions.includes(m.id);
          const meetsExtra = m.extra !== undefined ? m.extra : true;
          const isComplete = m.curr >= m.req && meetsExtra;
          const progressPercent = Math.min(100, (m.curr / m.req) * 100);

          return (
            <div 
              key={m.id} 
              className={`glass p-3 rounded-2xl border transition-all flex items-center justify-between ${
                m.prem ? 'border-blue-500/40 bg-blue-600/5' : 'border-slate-800'
              }`}
            >
              <div className="flex items-center space-x-3 flex-1">
                <div className={`p-2 rounded-xl bg-slate-900 border ${m.prem ? 'border-blue-500/30 text-blue-500' : 'border-slate-800 text-slate-500'}`}>
                  <m.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 overflow-hidden pr-2">
                  <h4 className="text-[10px] font-black uppercase truncate leading-none mb-1">{m.title}</h4>
                  <div className="flex items-center justify-between text-[7px] font-bold text-slate-600 mb-1">
                    <span>{dict[lang].prog} {m.curr}/{m.req}</span>
                    <span className="text-blue-500">৳{m.reward.toLocaleString()}</span>
                  </div>
                  <div className="h-1 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-1000"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <button 
                disabled={!isComplete || isClaimed}
                onClick={() => handleClaim(m.id, m.reward)}
                className={`ml-2 px-3 py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all min-w-[70px] ${
                  isClaimed 
                    ? 'bg-slate-900 text-slate-700 border border-slate-800' 
                    : isComplete 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20 active:scale-95 animate-pulse' 
                      : 'bg-slate-950 text-slate-700 opacity-60 border border-slate-800'
                }`}
              >
                {isClaimed ? dict[lang].claimed : dict[lang].claim}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-6 rounded-[2rem] glass border border-blue-500/10 text-center relative overflow-hidden">
        <div className="relative z-10">
          <Trophy className="w-8 h-8 text-blue-500 mx-auto mb-3" />
          <h3 className="text-sm font-black uppercase tracking-widest text-white">REWARD CENTER</h3>
          <p className="text-[8px] font-bold text-slate-500 uppercase mt-1">Gifts are credited instantly to your node balance.</p>
        </div>
      </div>
    </div>
  );
};

export default Mission;
