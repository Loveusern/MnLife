
import React, { useState, useEffect } from 'react';
import { Wallet, Plus, Minus, Rocket, PlayCircle, Building2, Settings, User as UserIcon, Bell, Sparkles, Bot, Info, Gift, Target } from 'lucide-react';
import { Language, User } from '../types';

interface HomeProps {
  onOpenMission: () => void;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenTutorial: () => void;
  onOpenCompany: () => void;
  onOpenAbout: () => void;
  lang: Language;
  onLangToggle: () => void;
  isLoggedIn: boolean;
  onAuthClick: () => void;
  user: User;
  onNotify?: (msg: string, type: any) => void;
}

const Home: React.FC<HomeProps> = ({ 
  onOpenMission,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenTutorial,
  onOpenCompany,
  onOpenAbout,
  lang, 
  onLangToggle, 
  isLoggedIn, 
  onAuthClick,
  user,
  onNotify
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
      title: "MNLife GLOBAL",
      subtitle: "Life Changing Platform"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1621504450168-b8c437542054?auto=format&fit=crop&q=80&w=800",
      title: "SECURE FUTURE",
      subtitle: "Daily Passive Income"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
      title: "TEAM GROWTH",
      subtitle: "Earn Unlimited Rewards"
    }
  ];

  // Slider Auto-play
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 3000); // Change slide every 3 seconds
    return () => clearInterval(slideTimer);
  }, []);

  const dict = {
    EN: {
      assets: 'TOTAL BALANCE',
      deposit: 'DEPOSIT',
      withdraw: 'WITHDRAW',
      tutorial: 'Tutorial',
      company: 'MNlife',
      about: 'Service',
      guest: 'Guest Mode',
      member: 'Active',
      live: 'LIVE PAYOUTS',
      mission: 'MISSION',
      marquee: 'MNLife OFFICIAL: THE #1 INVESTMENT PLATFORM. START YOUR JOURNEY TO FINANCIAL FREEDOM TODAY! 100% SECURE WITHDRAWALS.'
    },
    BN: {
      assets: 'মোট ব্যালেন্স',
      deposit: 'ডিপোজিট',
      withdraw: 'উইথড্র',
      tutorial: 'টিউটোরিয়াল',
      company: 'MNlife',
      about: 'সার্ভিস',
      guest: 'গেস্ট মোড',
      member: 'সক্রিয়',
      live: 'লাইভ পেমেন্ট প্রুফ',
      mission: 'মিশন',
      marquee: 'MNLife - আপনার জীবনের মোড় ঘুরিয়ে দেওয়ার সুযোগ! আজই ইনভেস্ট করুন এবং ঘরে বসে প্রতিদিন হাজার টাকা আয় করুন। ১০০% বিশ্বস্ত এবং সরকারি অনুমোদিত গেটওয়ে।'
    }
  };

  return (
    <div className="min-h-full pb-20 text-white">
      <header className="px-5 py-6 flex flex-col items-center sticky top-0 backdrop-blur-xl z-30 border-b border-blue-900/10 bg-black/60">
        <div className="w-full flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <button 
              onClick={onAuthClick}
              className={`p-2 rounded-xl border flex items-center space-x-2 transition-all active:scale-95 glass ${
                isLoggedIn ? 'border-blue-500/30 text-blue-500' : 'border-slate-800 text-slate-500'
              }`}
            >
              {isLoggedIn ? <Settings className="w-4 h-4" /> : <UserIcon className="w-4 h-4" />}
              <span className="text-[10px] font-bold uppercase tracking-tight">
                {isLoggedIn ? dict[lang].member : dict[lang].guest}
              </span>
            </button>
            
            <button 
              onClick={onLangToggle}
              className="bg-blue-600 border border-blue-500/20 px-4 py-1.5 rounded-xl active:scale-95 transition-all shadow-md"
            >
              <span className="text-[10px] font-bold text-white">{lang}</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2.5 rounded-xl border border-blue-500/10 glass text-blue-500 active:scale-90 transition-all relative">
              <Bell className="w-5 h-5" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-black animate-pulse"></div>
            </button>
          </div>
        </div>
      </header>

      {/* BALANCE + ACTION SECTION */}
      <div className="px-5 mt-6">
        <div className="glass border border-blue-500/20 rounded-[2.5rem] p-6 shadow-2xl relative overflow-hidden bg-gradient-to-br from-blue-900/10 to-transparent">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-48 h-48 bg-blue-600 rounded-full blur-[60px]"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-48 h-48 bg-cyan-600 rounded-full blur-[60px]"></div>
          </div>
          
          <div className="flex items-center justify-between relative z-10">
            <button 
              onClick={onOpenDeposit}
              className="flex flex-col items-center space-y-2 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 group-active:scale-90 transition-all border border-white/20">
                <Plus className="w-6 h-6" />
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">{dict[lang].deposit}</span>
            </button>

            <div className="flex flex-col items-center text-center space-y-1 flex-1 px-4">
              <p className="text-[8px] font-black text-blue-500 uppercase tracking-[0.4em] mb-1">{dict[lang].assets}</p>
              <h1 className="text-4xl font-black tracking-tighter text-white flex items-baseline">
                <span className="text-xl mr-1.5 text-blue-400 font-bold">৳</span>
                {isLoggedIn ? user.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '---'}
              </h1>
            </div>

            <button 
              onClick={onOpenWithdraw}
              className="flex flex-col items-center space-y-2 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 group-active:scale-90 transition-all border border-white/20">
                <Minus className="w-6 h-6" />
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">{dict[lang].withdraw}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-blue-600/5 border-y border-blue-900/10 py-2 mt-6 overflow-hidden">
        <div className="whitespace-nowrap animate-marquee flex items-center">
          <span className="text-[10px] font-semibold px-10 uppercase tracking-widest text-blue-400/80 flex items-center">
            <Sparkles className="w-3 h-3 mr-2" /> {dict[lang].marquee}
          </span>
          <span className="text-[10px] font-semibold px-10 uppercase tracking-widest text-blue-400/80 flex items-center">
            <Sparkles className="w-3 h-3 mr-2" /> {dict[lang].marquee}
          </span>
        </div>
      </div>

      {/* Full Width Mission Button */}
      <div className="px-5 mt-6">
        <button 
          onClick={onOpenMission}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 p-4 rounded-2xl text-[12px] font-black uppercase tracking-[0.3em] text-white shadow-[0_0_25px_rgba(37,99,235,0.3)] active:scale-95 transition-all flex items-center justify-center space-x-3 border border-white/10"
        >
          <Target className="w-5 h-5" />
          <span>{dict[lang].mission}</span>
        </button>
      </div>

      {/* Image Slider (Carousel) */}
      <div className="px-5 mt-6">
        <div className="relative w-full aspect-[18/9] rounded-[2rem] overflow-hidden border border-blue-500/10 glass shadow-xl group">
          {banners.map((banner, index) => (
            <div 
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            >
              <img 
                src={banner.image} 
                className="w-full h-full object-cover opacity-40 brightness-75 transition-transform duration-[5000ms] ease-out scale-105"
                alt={banner.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-5 left-6 animate-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-2xl font-bold tracking-tight text-white uppercase text-shadow">{banner.title}</h2>
                <p className="text-[8px] font-bold text-blue-500 uppercase tracking-[0.4em] mt-1">{banner.subtitle}</p>
              </div>
            </div>
          ))}
          
          {/* Slider Indicators */}
          <div className="absolute bottom-3 right-5 flex space-x-1.5">
            {banners.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-4 bg-blue-500' : 'w-1.5 bg-white/20'}`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 mt-6 grid grid-cols-3 gap-3 pb-12">
        <button 
          onClick={onOpenTutorial}
          className="glass border border-blue-500/10 p-3 rounded-2xl flex flex-col items-center space-y-2 active:scale-95 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center border border-blue-500/10">
            <PlayCircle className="w-5 h-5 text-blue-500" />
          </div>
          <span className="text-[8px] font-bold uppercase">{dict[lang].tutorial}</span>
        </button>
        
        <button 
          onClick={onOpenCompany}
          className="glass border border-blue-500/10 p-3 rounded-2xl flex flex-col items-center space-y-2 active:scale-95 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-600/10 flex items-center justify-center border border-cyan-500/10">
            <Building2 className="w-5 h-5 text-cyan-500" />
          </div>
          <span className="text-[8px] font-bold uppercase">{dict[lang].company}</span>
        </button>

        <button 
          onClick={onOpenAbout}
          className="glass border border-blue-500/10 p-3 rounded-2xl flex flex-col items-center space-y-2 active:scale-95 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600/10 flex items-center justify-center border border-emerald-500/10">
            <Info className="w-5 h-5 text-emerald-500" />
          </div>
          <span className="text-[8px] font-bold uppercase">{dict[lang].about}</span>
        </button>
      </div>
    </div>
  );
};

export default Home;
