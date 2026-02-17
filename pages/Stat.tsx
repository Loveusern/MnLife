
import React from 'react';
import { Wallet, Zap, Calendar, Clock, BadgeCheck, DollarSign, Smartphone, Fingerprint, ShieldCheck, Crown, QrCode, Copy, Rocket, FileBadge, FileText, Lock } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis } from 'recharts';
import { Language, User } from '../types';

interface StatProps {
  lang: Language;
  user: User;
  onNotify?: (msg: string, type: any) => void;
  isLoggedIn?: boolean;
  onOpenCertificate: () => void;
  onOpenContract: () => void;
  onOpenOfferLetter: () => void;
}

const Stat: React.FC<StatProps> = ({ 
  lang, 
  user, 
  onNotify, 
  isLoggedIn = false,
  onOpenCertificate,
  onOpenContract,
  onOpenOfferLetter
}) => {
  const chartData = [
    { name: 'Mon', income: 45 },
    { name: 'Tue', income: 65 },
    { name: 'Wed', income: user.todayEarnings * 0.8 },
    { name: 'Thu', income: user.todayEarnings },
    { name: 'Fri', income: 75 },
    { name: 'Sat', income: 110 },
    { name: 'Sun', income: 130 },
  ];

  const dict = {
    EN: {
      yield: "Today Yield",
      yesterday: "Yesterday",
      weekly: "Weekly Flow",
      monthly: "Monthly Flow",
      value: "Total Value",
      profit: "Net Profit",
      growth: "Growth Index",
      nodeId: "Node ID",
      phone: "Mobile",
      copied: "Referral ID Copied!",
      tier: 'Elite Membership',
      locked: 'LOCKED',
      viewCert: 'VIEW CERTIFICATE',
      viewContract: 'VIEW CONTRACT',
      viewOffer: 'VIEW OFFER LETTER',
      upgradeMsg: 'Upgrade to VIP to access this document'
    },
    BN: {
      yield: "আজকের আয়",
      yesterday: "গতকাল",
      weekly: "সাপ্তাহিক আয়",
      monthly: "মাসিক আয়",
      value: "মোট ব্যালেন্স",
      profit: "মোট লাভ",
      growth: "গ্রোথ ইনডেক্স",
      nodeId: "ইউজার আইডি",
      phone: "মোবাইল",
      copied: "রেফারেল আইডি কপি করা হয়েছে",
      tier: 'এলিট মেম্বারশিপ',
      locked: 'লক করা',
      viewCert: 'সার্টিফিকেট দেখুন',
      viewContract: 'কন্ট্রাক্ট পেপার',
      viewOffer: 'নিয়োগপত্র দেখুন',
      upgradeMsg: 'এই ডকুমেন্টটি দেখতে ভিআইপি লেভেল আপগ্রেড করুন'
    }
  };

  const isVip = user.vipLevel !== 'INTERN';

  const handleLockedClick = () => {
    if (onNotify) {
      onNotify(dict[lang].upgradeMsg, 'WARNING');
    }
  };

  const mainStats = [
    { label: dict[lang].yield, value: isLoggedIn ? `৳ ${user.todayEarnings.toFixed(2)}` : "---", icon: Zap, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: dict[lang].yesterday, value: "৳ 0.00", icon: Clock, color: "text-slate-400", bg: "bg-slate-400/10" },
    { label: dict[lang].weekly, value: isLoggedIn ? `৳ ${(user.todayEarnings * 2.5).toFixed(2)}` : "---", icon: Calendar, color: "text-cyan-500", bg: "bg-cyan-500/10" },
    { label: dict[lang].monthly, value: isLoggedIn ? `৳ ${user.totalEarnings.toFixed(2)}` : "---", icon: Wallet, color: "text-slate-400", bg: "bg-slate-400/10" },
  ];

  const handleCopy = () => {
    if (!isLoggedIn) {
      if (onNotify) onNotify('Login to use referral', 'WARNING');
      return;
    }
    navigator.clipboard.writeText(user.referralCode);
    if (onNotify) onNotify(dict[lang].copied, 'SUCCESS');
  };

  const formattedPhone = isLoggedIn ? user.phone.replace(/(\d{3})\d{5}(\d{2})/, '$1*****$2') : "01*********";

  return (
    <div className="min-h-full pb-32 flex flex-col text-white relative">
      <div className="flex flex-col items-center px-6 pt-8 z-20 space-y-6">
        <div className="w-24 h-24 p-4 rounded-3xl bg-slate-950 border border-blue-500/20 flex items-center justify-center shadow-xl glass">
          <QrCode className="w-full h-full text-blue-500" />
        </div>

        <div className="flex justify-between items-center w-full">
          <div className="glass border border-blue-500/10 px-3 py-2 rounded-xl shadow-lg flex items-center space-x-2">
            <Fingerprint className="w-3 h-3 text-blue-500" />
            <span className="text-xs font-semibold">{isLoggedIn ? user.uid : '---'}</span>
          </div>
          <div className="glass border border-blue-500/10 px-3 py-2 rounded-xl shadow-lg flex items-center space-x-2">
            <Smartphone className="w-3 h-3 text-blue-500" />
            <span className="text-xs font-semibold text-blue-400">{formattedPhone}</span>
          </div>
        </div>
      </div>

      <div className="px-6 pt-4 pb-14 rounded-b-[3rem] border-b border-blue-900/20 bg-gradient-to-b from-blue-950/20 to-transparent">
        <div className="flex flex-col items-center">
          <div className="relative mb-6">
            <div className="w-28 h-28 rounded-full border-2 border-blue-500/20 p-1 bg-slate-900 shadow-2xl overflow-hidden">
               <div className="w-full h-full rounded-full overflow-hidden bg-black">
                <img 
                  src={`https://api.dicebear.com/7.x/notionists/svg?seed=${(isLoggedIn && user.avatar) || 'guest'}`} 
                  className="w-full h-full object-cover" 
                  alt="Avatar" 
                />
               </div>
            </div>
            {isLoggedIn && (
              <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-2 border-4 border-black shadow-xl">
                <BadgeCheck className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          
          <div className="w-full text-center space-y-3">
            <h2 className="text-2xl font-bold">{isLoggedIn ? user.name : 'Guest User'}</h2>
            
            <div className="flex items-center justify-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full w-fit mx-auto">
              <Crown className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">{isLoggedIn ? user.vipLevel : 'GUEST'} RANK</span>
            </div>

            <div onClick={handleCopy} className="glass border border-blue-500/20 px-4 py-3 rounded-2xl flex items-center justify-between space-x-4 w-full max-w-[240px] mx-auto active:scale-95 transition-all cursor-pointer">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <div className="text-left">
                  <p className="text-[8px] text-slate-500 uppercase font-semibold">Referral ID</p>
                  <p className="text-xs font-bold tracking-widest">{isLoggedIn ? user.referralCode : '---'}</p>
                </div>
              </div>
              <Copy className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 space-y-6 -mt-8">
        <div className="glass border border-blue-500/20 rounded-[2rem] p-8 shadow-2xl text-center">
            <div className="flex justify-center items-center space-x-2 mb-1">
              <Wallet className="w-4 h-4 text-blue-500" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{dict[lang].value}</p>
            </div>
            <h2 className="text-4xl font-bold text-white">৳ {isLoggedIn ? user.balance.toFixed(2) : '---'}</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {mainStats.map((stat, i) => (
            <div key={i} className="glass p-5 rounded-3xl border border-blue-500/10 flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center shrink-0`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">{stat.label}</p>
                <p className="text-sm font-bold text-white">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ELITE MEMBERSHIP SECTION - MOVED HERE */}
        <div className={`glass border border-blue-500/10 p-8 rounded-[2rem] relative overflow-hidden shadow-lg transition-all ${isVip ? 'border-blue-500/30' : ''}`}>
          <div className="relative z-10">
            <p className="text-[8px] font-bold text-blue-500 uppercase tracking-widest mb-4">{dict[lang].tier}</p>
            
            <div className="flex flex-col space-y-3">
              {/* Offer Letter Button - OPEN TO ALL */}
              <button 
                onClick={onOpenOfferLetter}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl text-[9px] font-bold uppercase tracking-widest shadow-xl flex items-center space-x-2 active:scale-95 transition-all w-full justify-center"
              >
                <FileBadge className="w-4 h-4" />
                <span>{dict[lang].viewOffer}</span>
              </button>

              {/* Contract Button */}
              <button 
                onClick={isVip && isLoggedIn ? onOpenContract : handleLockedClick}
                className={`px-6 py-3 rounded-xl text-[9px] font-bold uppercase tracking-widest shadow-xl flex items-center justify-center space-x-2 active:scale-95 transition-all w-full ${
                  isVip && isLoggedIn ? 'bg-white/5 border border-white/10 text-white' : 'bg-slate-900/50 border border-slate-800 text-slate-600'
                }`}
              >
                {isVip && isLoggedIn ? <FileText className="w-4 h-4 text-blue-500" /> : <Lock className="w-4 h-4" />}
                <span>{dict[lang].viewContract}</span>
              </button>

              {/* Certificate Button */}
              <button 
                onClick={isVip && isLoggedIn ? onOpenCertificate : handleLockedClick}
                className={`px-6 py-3 rounded-xl text-[9px] font-bold uppercase tracking-widest shadow-xl flex items-center justify-center space-x-2 active:scale-95 transition-all w-full ${
                  isVip && isLoggedIn ? 'bg-white/5 border border-white/10 text-white' : 'bg-slate-900/50 border border-slate-800 text-slate-600'
                }`}
              >
                {isVip && isLoggedIn ? <ShieldCheck className="w-4 h-4 text-blue-500" /> : <Lock className="w-4 h-4" />}
                <span>{dict[lang].viewCert}</span>
              </button>
            </div>
          </div>
          <Rocket className={`absolute -bottom-6 -right-6 w-32 h-32 transition-all ${isVip && isLoggedIn ? 'opacity-20 text-blue-400' : 'opacity-10 text-blue-500'}`} />
        </div>

        <div className="glass border border-blue-500/20 bg-slate-950 rounded-3xl p-6 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">{dict[lang].profit}</p>
            <h2 className="text-2xl font-bold text-blue-500">৳ {isLoggedIn ? user.totalEarnings.toFixed(2) : '---'}</h2>
          </div>
          <div className="bg-blue-600/10 p-4 rounded-xl border border-blue-500/20">
            <DollarSign className="w-6 h-6 text-blue-500" />
          </div>
        </div>

        {isLoggedIn && (
          <div className="glass border border-blue-500/5 p-8 rounded-[2rem] mb-12 shadow-inner">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-[10px] uppercase text-slate-500 tracking-widest">{dict[lang].growth}</h3>
              <span className="text-[9px] font-bold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded-md">+12.4%</span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fontSize: 9, fill: '#64748b'}}
                    dy={10}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="income" 
                    stroke="#3b82f6" 
                    strokeWidth={3} 
                    fill="url(#colorIncome)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stat;
