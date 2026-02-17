
import React, { useState, useEffect } from 'react';
import { Crown, Check, Zap, Star, ShieldCheck, Diamond, Trophy, Calendar, Clock, Gem, Rocket, Sparkles, Target, AlertTriangle, X } from 'lucide-react';
import { Language, User, VipTierName } from '../types';

interface VipProps {
  lang: Language;
  user: User;
  updateUser: (updates: Partial<User>) => void;
  onNotify: (msg: string, type: any) => void;
  isLoggedIn?: boolean;
}

const CountdownTimer: React.FC<{ activationDate: string, validityDays: number }> = ({ activationDate, validityDays }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const start = new Date(activationDate).getTime();
      const end = start + validityDays * 24 * 60 * 60 * 1000;
      const now = new Date().getTime();
      const difference = end - now;
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [activationDate, validityDays]);

  return (
    <div className="flex items-center justify-center space-x-2 bg-black/40 backdrop-blur-md border border-white/20 rounded-xl py-2 px-4 shadow-inner mt-2">
      <Clock className="w-3.5 h-3.5 text-white/80" />
      <div className="flex items-center space-x-1 font-black text-[10px] tabular-nums text-white uppercase tracking-widest">
        <span>{timeLeft.days}d</span>
        <span>:</span>
        <span>{String(timeLeft.hours).padStart(2, '0')}h</span>
        <span>:</span>
        <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>
        <span>:</span>
        <span>{String(timeLeft.seconds).padStart(2, '0')}s</span>
      </div>
    </div>
  );
};

const Vip: React.FC<VipProps> = ({ lang, user, updateUser, onNotify, isLoggedIn = false }) => {
  const [confirmTier, setConfirmTier] = useState<any | null>(null);

  const dict = {
    EN: {
      title: 'Elite Memberships',
      subtitle: 'Choose your path to wealth',
      daily: 'Daily Income',
      monthly: 'Monthly',
      total: 'Total Revenue',
      tasks: 'Daily Tasks',
      price: 'Unlock Price',
      validity: 'Duration',
      activate: 'ACTIVATE NOW',
      current: 'ACTIVE PLAN',
      insufficient: 'Insufficient Balance',
      success: 'VIP Tier Upgraded!',
      confirmTitle: 'Confirm Purchase',
      confirmMsg: 'Are you sure you want to upgrade to',
      yes: 'YES, ACTIVATE',
      no: 'CANCEL',
      botBonus: 'Free Bot Included!'
    },
    BN: {
      title: 'এলিট মেম্বারশিপ',
      subtitle: 'আপনার আয়ের পথ বেছে নিন',
      daily: 'দৈনিক আয়',
      monthly: 'মাসিক আয়',
      total: 'মোট আয়',
      tasks: 'দৈনিক কাজ',
      price: 'আনলক মূল্য',
      validity: 'মেয়াদ',
      activate: 'এক্টিভ করুন',
      current: 'বর্তমান প্ল্যান',
      insufficient: 'ব্যালেন্স পর্যাপ্ত নয়',
      success: 'ভিআইপি লেভেল পরিবর্তন হয়েছে!',
      confirmTitle: 'নিশ্চিত করুন',
      confirmMsg: 'আপনি কি আপগ্রেড করতে চান',
      yes: 'হ্যাঁ, চালু করুন',
      no: 'বাতিল করুন',
      botBonus: 'বট ফ্রি!'
    }
  };

  const handleActivateClick = (tier: any) => {
     if (!isLoggedIn) {
      onNotify(lang === 'EN' ? 'Please login to activate VIP' : 'ভিআইপি সচল করতে লগইন করুন', 'INFO');
      return;
    }
    setConfirmTier(tier);
  };

  const handleConfirmPurchase = () => {
    if (!confirmTier) return;

    const cost = parseInt(confirmTier.price.replace(/[^0-9]/g, '')) || 0;
    if (user.balance < cost) {
      onNotify(dict[lang].insufficient, 'ERROR');
      setConfirmTier(null);
      return;
    }

    const updates: Partial<User> = {
      balance: user.balance - cost,
      vipLevel: confirmTier.name as VipTierName,
      vipActivationDate: new Date().toISOString()
    };

    // Auto-grant Bot if Assistant (VIP 1) purchased
    if (confirmTier.name === 'ASSISTANT' && !user.hasBot) {
      updates.hasBot = true;
      onNotify(lang === 'EN' ? 'VIP Upgraded & Free Bot Activated!' : 'ভিআইপি আপগ্রেড ও ফ্রি বট চালু হয়েছে!', 'SUCCESS');
    } else {
      onNotify(dict[lang].success, 'SUCCESS');
    }

    updateUser(updates);
    setConfirmTier(null);
  };

  const tiers = [
    { 
      name: 'INTERN', 
      price: '৳ 0', 
      daily: '৳ 20', 
      monthly: '৳ 600', 
      total: '৳ 600',
      tasks: '5', 
      validity: '30 Days', 
      validityDays: 30, 
      icon: Star, 
      gradient: 'from-slate-700 via-slate-800 to-black',
      border: 'border-slate-500/30',
      shadow: 'shadow-slate-500/20',
      accent: 'text-slate-300'
    },
    { 
      name: 'ASSISTANT', 
      price: '৳ 1,500', 
      daily: '৳ 60', 
      monthly: '৳ 1,800', 
      total: '৳ 21,900',
      tasks: '6', 
      validity: '365 Days', 
      validityDays: 365, 
      icon: ShieldCheck, 
      gradient: 'from-blue-600 via-blue-800 to-slate-950',
      border: 'border-blue-500/30',
      shadow: 'shadow-blue-500/20',
      accent: 'text-blue-200',
      bonus: true
    },
    { 
      name: 'STAFF', 
      price: '৳ 5,000', 
      daily: '৳ 200', 
      monthly: '৳ 6,000', 
      total: '৳ 73,000',
      tasks: '8', 
      validity: '365 Days', 
      validityDays: 365, 
      icon: Trophy, 
      gradient: 'from-violet-600 via-purple-900 to-slate-950',
      border: 'border-purple-500/30',
      shadow: 'shadow-purple-500/20',
      accent: 'text-purple-200'
    },
    { 
      name: 'MANAGER', 
      price: '৳ 15,000', 
      daily: '৳ 600', 
      monthly: '৳ 18,000', 
      total: '৳ 2,19,000',
      tasks: '12', 
      validity: '365 Days', 
      validityDays: 365, 
      icon: Crown, 
      gradient: 'from-rose-600 via-red-900 to-slate-950',
      border: 'border-rose-500/30',
      shadow: 'shadow-rose-500/20',
      accent: 'text-rose-200'
    },
    { 
      name: 'DIRECTOR', 
      price: '৳ 50,000', 
      daily: '৳ 2,000', 
      monthly: '৳ 60,000', 
      total: '৳ 7,30,000',
      tasks: '20', 
      validity: '365 Days', 
      validityDays: 365, 
      icon: Diamond, 
      gradient: 'from-emerald-600 via-teal-900 to-slate-950',
      border: 'border-emerald-500/30',
      shadow: 'shadow-emerald-500/20',
      accent: 'text-emerald-200'
    },
    { 
      name: 'CEO', 
      price: '৳ 150,000', 
      daily: '৳ 6,000', 
      monthly: '৳ 1,80,000', 
      total: '৳ 21,90,000',
      tasks: '40', 
      validity: '365 Days', 
      validityDays: 365, 
      icon: Gem, 
      gradient: 'from-amber-400 via-yellow-600 to-yellow-900',
      border: 'border-amber-400/50',
      shadow: 'shadow-amber-500/30',
      accent: 'text-white'
    },
    { 
      name: 'CHAIRMAN', 
      price: '৳ 5,000,000', 
      daily: '৳ 200,000', 
      monthly: '৳ 6,000,000', 
      total: '৳ 73,000,000',
      tasks: '100', 
      validity: '365 Days', 
      validityDays: 365, 
      icon: Crown, 
      gradient: 'from-fuchsia-600 via-pink-600 to-rose-600',
      border: 'border-fuchsia-400/50',
      shadow: 'shadow-fuchsia-500/30',
      accent: 'text-white'
    }
  ];

  return (
    <div className="min-h-full p-5 pb-24 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 sticky top-0 z-20 bg-black/80 backdrop-blur-xl py-2 border-b border-white/5">
        <div>
           <h2 className="text-xl font-black tracking-tight uppercase leading-none bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
             {dict[lang].title}
           </h2>
           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
             {dict[lang].subtitle}
           </p>
        </div>
        <div className="p-2 rounded-full bg-blue-600/10 border border-blue-500/20 animate-pulse">
           <Crown className="w-5 h-5 text-blue-500" />
        </div>
      </div>
      
      <div className="space-y-6">
        {tiers.map((v, i) => (
          <div 
            key={i} 
            className={`relative rounded-[2.5rem] overflow-hidden transition-all duration-300 group ${v.shadow} shadow-2xl`}
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${v.gradient} opacity-90 group-hover:opacity-100 transition-opacity duration-500`}></div>
            
            {/* Noise/Texture Pattern (Optional) */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

            {/* Glowing Border Effect */}
            <div className={`absolute inset-0 rounded-[2.5rem] border ${v.border} pointer-events-none`}></div>

            <div className="relative z-10 p-6">
              {/* Card Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
                    <v.icon className={`w-7 h-7 ${v.accent} drop-shadow-md`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tighter uppercase text-white drop-shadow-lg leading-none">{v.name}</h3>
                    <div className="flex items-center space-x-2 mt-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-black/30 text-[8px] font-black uppercase tracking-widest text-white/70 backdrop-blur-sm border border-white/10">Level {i}</span>
                      <span className="px-2 py-0.5 rounded-md bg-black/30 text-[8px] font-black uppercase tracking-widest text-white/70 backdrop-blur-sm border border-white/10">{v.validity}</span>
                    </div>
                  </div>
                </div>
                {/* Price Tag */}
                <div className="text-right flex flex-col items-end space-y-1">
                   <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 inline-block">
                     <p className="text-lg font-black text-white leading-none">{v.price}</p>
                   </div>
                   {v.bonus && (
                     <div className="px-2 py-0.5 bg-amber-500 rounded text-black font-black text-[8px] uppercase tracking-widest animate-pulse">
                        {dict[lang].botBonus}
                     </div>
                   )}
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex flex-col justify-center">
                  <div className="flex items-center space-x-1 mb-1">
                    <Zap className={`w-3 h-3 ${v.accent}`} />
                    <p className="text-[7px] font-black text-white/60 uppercase tracking-wider">{dict[lang].daily}</p>
                  </div>
                  <p className="text-sm font-black text-white">{v.daily}</p>
                </div>
                
                <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex flex-col justify-center">
                  <div className="flex items-center space-x-1 mb-1">
                    <Calendar className={`w-3 h-3 ${v.accent}`} />
                    <p className="text-[7px] font-black text-white/60 uppercase tracking-wider">{dict[lang].monthly}</p>
                  </div>
                  <p className="text-sm font-black text-white">{v.monthly}</p>
                </div>

                <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex flex-col justify-center">
                  <div className="flex items-center space-x-1 mb-1">
                    <Target className={`w-3 h-3 ${v.accent}`} />
                    <p className="text-[7px] font-black text-white/60 uppercase tracking-wider">{dict[lang].tasks}</p>
                  </div>
                  <p className="text-sm font-black text-white">{v.tasks}</p>
                </div>

                <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex flex-col justify-center relative overflow-hidden">
                  <div className={`absolute -right-2 -bottom-2 opacity-20 ${v.accent}`}>
                     <Sparkles className="w-8 h-8" />
                  </div>
                  <div className="flex items-center space-x-1 mb-1">
                    <Rocket className={`w-3 h-3 ${v.accent}`} />
                    <p className="text-[7px] font-black text-white/60 uppercase tracking-wider">{dict[lang].total}</p>
                  </div>
                  <p className="text-sm font-black text-white">{v.total}</p>
                </div>
              </div>

              {/* Action Button */}
              {isLoggedIn && user.vipLevel === v.name ? (
                <div className="space-y-3">
                  <div className="w-full bg-emerald-500/20 backdrop-blur-xl text-emerald-300 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-center border border-emerald-500/30 shadow-lg flex items-center justify-center space-x-2">
                    <Check className="w-4 h-4" />
                    <span>{dict[lang].current}</span>
                  </div>
                  <CountdownTimer activationDate={user.vipActivationDate} validityDays={v.validityDays} />
                </div>
              ) : (
                <button 
                  onClick={() => handleActivateClick(v)} 
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] active:scale-95 transition-all shadow-xl hover:bg-slate-100 flex items-center justify-center space-x-2 group-hover:shadow-2xl"
                >
                  <Rocket className="w-3 h-3 text-white" />
                  <span>{dict[lang].activate}</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center opacity-40">
        <p className="text-[8px] font-black uppercase tracking-[0.4em]">MNLife GLOBAL PROTOCOL</p>
      </div>

      {/* Confirmation Dialog */}
      {confirmTier && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 backdrop-blur-md bg-black/60">
           <div className="w-full max-w-sm glass border border-blue-500/30 rounded-[2.5rem] p-6 text-center animate-in zoom-in duration-200 shadow-2xl">
              <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
                 <AlertTriangle className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-lg font-black uppercase text-white mb-2">{dict[lang].confirmTitle}</h3>
              <p className="text-xs font-bold text-slate-400 mb-6 px-4">
                 {dict[lang].confirmMsg} <span className="text-blue-400">{confirmTier.name}</span> for <span className="text-white">{confirmTier.price}</span>?
              </p>
              
              <div className="flex space-x-3">
                 <button 
                    onClick={() => setConfirmTier(null)}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 text-[10px] font-black uppercase tracking-widest text-slate-400 active:scale-95 transition-all"
                 >
                    {dict[lang].no}
                 </button>
                 <button 
                    onClick={handleConfirmPurchase}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 border border-blue-500 text-[10px] font-black uppercase tracking-widest text-white active:scale-95 transition-all shadow-lg shadow-blue-500/20"
                 >
                    {dict[lang].yes}
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Vip;
