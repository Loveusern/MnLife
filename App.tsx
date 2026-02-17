
import React, { useState, useEffect, useRef } from 'react';
import BottomNavigation from './components/BottomNavigation';
import Home from './pages/Home';
import Work from './pages/Work';
import Vip from './pages/Vip';
import Team from './pages/Team';
import Stat from './pages/Stat';
import Mission from './pages/Mission';
import Deposit from './pages/Deposit';
import Withdraw from './pages/Withdraw';
import Tutorial from './pages/Tutorial';
import Company from './pages/Company';
import About from './pages/About';
import TeamHistory from './pages/TeamHistory';
import Certificate from './pages/Certificate';
import Contract from './pages/Contract';
import OfferLetter from './pages/OfferLetter';
import Config from './pages/Config';
import AuthDialog from './components/AuthDialog';
import AdminApp from './admin/AdminApp'; // Import Admin App
import { NavItem, Language, User } from './types';
import { RefreshCw, CheckCircle2, XCircle, Info, AlertTriangle, X, Bot, Cpu, LogOut, Gift, Sparkles, ArrowRight } from 'lucide-react';
import { syncUser, updateUserDB, getUserOnce, saveUser } from './services/supabaseService';

type SubPage = 'NONE' | 'MISSION' | 'DEPOSIT' | 'WITHDRAW' | 'TUTORIAL' | 'COMPANY' | 'ABOUT' | 'TEAM_HISTORY' | 'CERTIFICATE' | 'CONTRACT' | 'OFFER_LETTER' | 'CONFIG';

interface Toast {
  id: number;
  message: string;
  type: 'SUCCESS' | 'ERROR' | 'INFO' | 'WARNING';
}

const DEFAULT_USER: User = {
  uid: 'GUEST',
  name: 'Guest User',
  phone: '',
  password: '',
  balance: 0,
  vipLevel: 'INTERN', // Default level
  vipActivationDate: new Date().toISOString(),
  joinDate: new Date().toISOString(),
  totalEarnings: 0,
  todayEarnings: 0,
  tasksCompletedToday: 0,
  teamCount: 0,
  level1Count: 0,
  level2Count: 0,
  level3Count: 0,
  vipTeamCount: 0,
  nonVipTeamCount: 0,
  teamDeposit: 0,
  teamWithdraw: 0,
  teamReferCommission: 0,
  teamTaskCommission: 0,
  todayReferCount: 0,
  referralCode: '---',
  avatar: 'Abby',
  hasBot: false
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>(NavItem.HOME);
  const [language, setLanguage] = useState<Language>('EN');
  const [subPage, setSubPage] = useState<SubPage>('NONE');
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // Auto Task States (Renamed logic from Bot)
  const [isBotRunning, setIsBotRunning] = useState(false);
  const [botProgress, setBotProgress] = useState(0);
  const [botStatus, setBotStatus] = useState('');

  // Offer Popup State
  const [showOfferPopup, setShowOfferPopup] = useState(false);

  const [user, setUser] = useState<User>(() => {
    const savedGuest = localStorage.getItem('hnylf_guest_user');
    return savedGuest ? JSON.parse(savedGuest) : DEFAULT_USER;
  });

  // Show Offer Popup on Mount (Only if not already logged in/or just general promo)
  useEffect(() => {
    const timer = setTimeout(() => {
      // Don't show offer to admin
      if (user.phone !== '01700000000') {
        setShowOfferPopup(true);
      }
    }, 2000); 
    return () => clearTimeout(timer);
  }, [user.phone]);

  useEffect(() => {
    if (!isLoggedIn) {
      localStorage.setItem('hnylf_guest_user', JSON.stringify(user));
    }
  }, [user, isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn && user.phone) {
      const unsubscribe = syncUser(user.phone, (updatedUser) => {
        setUser(updatedUser);
      });
      return () => unsubscribe();
    }
  }, [isLoggedIn, user.phone]);

  const notify = (message: string, type: Toast['type'] = 'INFO') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const updateUser = async (updates: Partial<User>) => {
    if (isLoggedIn && user.phone) {
      await updateUserDB(user.phone, updates);
    } else {
      setUser(prev => ({ ...prev, ...updates }));
    }
  };

  const checkLogin = () => {
    if (!isLoggedIn) {
      setShowAuthDialog(true);
      return false;
    }
    return true;
  };

  const handleTabChange = (tab: NavItem) => {
    // Guest can access all tabs
    setActiveTab(tab);
    setSubPage('NONE');
    setIsNavVisible(true);
  };

  const getVipLimit = () => {
    switch (user.vipLevel) {
      case 'INTERN': return 5;
      case 'ASSISTANT': return 6;
      case 'STAFF': return 8;
      case 'MANAGER': return 12;
      case 'DIRECTOR': return 20;
      case 'CEO': return 40;
      case 'CHAIRMAN': return 100;
      default: return 5;
    }
  };

  const getRewardPerTask = () => {
    switch (user.vipLevel) {
      case 'INTERN': return 4;
      case 'ASSISTANT': return 10;
      case 'STAFF': return 25;
      case 'MANAGER': return 50;
      case 'DIRECTOR': return 100;
      case 'CEO': return 150;
      case 'CHAIRMAN': return 2000;
      default: return 4;
    }
  };

  const handleAutoBot = async () => {
    if (!checkLogin()) return;

    if (!user.hasBot) {
       notify(language === 'EN' ? 'Please purchase the Auto Task first' : 'দয়া করে আগে অটো টাস্ক কিনুন', 'WARNING');
       return;
    }

    const limit = getVipLimit();
    const completed = user.tasksCompletedToday;
    const remaining = limit - completed;

    if (remaining <= 0) {
      notify(language === 'EN' ? 'All tasks complete for today!' : 'আজকের সব কাজ শেষ!', 'INFO');
      return;
    }

    setIsBotRunning(true);
    setBotProgress(0);
    
    const messages = [
      language === 'EN' ? 'Initializing Neural Link...' : 'নিউরাল লিঙ্ক শুরু হচ্ছে...',
      language === 'EN' ? 'Scanning Network Nodes...' : 'নেটওয়ার্ক নোড স্ক্যান হচ্ছে...',
      language === 'EN' ? 'Bypassing Task Security...' : 'টাস্ক সিকিউরিটি বাইপাস হচ্ছে...',
      language === 'EN' ? 'Synchronizing Rewards...' : 'পুরস্কার সিনক্রোনাইজ হচ্ছে...',
      language === 'EN' ? 'Submitting Meta-Reviews...' : 'মেটা-রিভিউ জমা হচ্ছে...'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      setBotProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          completeBotTask(remaining);
          return 100;
        }
        if (prev % 20 === 0) {
          setBotStatus(messages[currentStep]);
          currentStep++;
        }
        return prev + 2;
      });
    }, 50);
  };

  const completeBotTask = async (taskCount: number) => {
    const rewardPerTask = getRewardPerTask();
    const totalReward = taskCount * rewardPerTask;
    
    await updateUser({
      balance: user.balance + totalReward,
      todayEarnings: user.todayEarnings + totalReward,
      totalEarnings: user.totalEarnings + totalReward,
      tasksCompletedToday: getVipLimit()
    });

    setTimeout(() => {
      setIsBotRunning(false);
      notify(
        language === 'EN' ? `Auto Task completed ${taskCount} tasks! Earned ৳${totalReward}` : `অটো টাস্ক ${taskCount}টি টাস্ক সম্পন্ন করেছে! আয় হয়েছে ৳${totalReward}`, 
        'SUCCESS'
      );
    }, 500);
  };

  const handleAuthSubmit = async (phone: string, password: string, mode: 'LOGIN' | 'REGISTER', inviteCode?: string) => {
    if (!phone || !password || phone.length < 10) {
      notify(language === 'EN' ? 'Check Phone & Password' : 'ফোন এবং পাসওয়ার্ড চেক করুন', 'WARNING');
      return;
    }

    setIsRefreshing(true);
    try {
      const existingUser = await getUserOnce(phone);
      
      if (mode === 'LOGIN') {
        if (!existingUser) {
          notify(language === 'EN' ? 'User Not Found' : 'ইউজার পাওয়া যায়নি', 'ERROR');
        } else if (existingUser.password !== password) {
          notify(language === 'EN' ? 'Wrong Password' : 'ভুল পাসওয়ার্ড', 'ERROR');
        } else {
          setUser(existingUser);
          setIsLoggedIn(true);
          notify(language === 'EN' ? 'Login Successful' : 'লগইন সফল হয়েছে', 'SUCCESS');
          setShowAuthDialog(false);
        }
      } else {
        if (existingUser) {
          notify(language === 'EN' ? 'Already Registered' : 'ইতিমধ্যে নিবন্ধিত', 'ERROR');
        } else {
          // Strict Referral Check
          if (!inviteCode || inviteCode.trim() === '') {
             notify(language === 'EN' ? 'Referral Code is Required' : 'রেফার কোড অবশ্যই দিতে হবে', 'ERROR');
             setIsRefreshing(false);
             return;
          }

          const newUser: User = { 
            ...DEFAULT_USER,
            phone, 
            password,
            uid: Math.floor(10000000 + Math.random() * 90000000).toString(),
            joinDate: new Date().toISOString(),
            referralCode: 'MN-' + Math.floor(1000 + Math.random() * 9000),
            referrer: inviteCode // Save referrer info
          };
          await saveUser(newUser);
          setUser(newUser);
          setIsLoggedIn(true);
          notify(language === 'EN' ? 'Welcome to MNLife' : 'MNLife এ স্বাগতম', 'SUCCESS');
          setShowAuthDialog(false);
        }
      }
    } catch (err) {
      console.error(err);
      notify('System Busy', 'ERROR');
    } finally {
      setIsRefreshing(false);
    }
  };

  const scrollRef = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current) return;
      const st = scrollRef.current.scrollTop;
      setIsNavVisible(st <= lastScrollTop.current || st <= 80);
      lastScrollTop.current = st <= 0 ? 0 : st;
    };
    const currentScrollRef = scrollRef.current;
    currentScrollRef?.addEventListener('scroll', handleScroll);
    return () => currentScrollRef?.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthClick = () => {
    if (isLoggedIn) {
      setSubPage('CONFIG');
    } else {
      setShowAuthDialog(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(DEFAULT_USER);
    setSubPage('NONE');
    setActiveTab(NavItem.HOME);
    notify(language === 'EN' ? 'Logged Out' : 'লগআউট হয়েছে', 'INFO');
  };

  // CHECK IF ADMIN IS LOGGED IN
  if (isLoggedIn && user.phone === '01700000000') {
    return <AdminApp onLogout={handleLogout} />;
  }

  const renderPage = () => {
    if (subPage === 'MISSION') return <Mission onBack={() => setSubPage('NONE')} lang={language} user={user} updateUser={updateUser} onNotify={notify} />;
    if (subPage === 'DEPOSIT') return <Deposit onBack={() => setSubPage('NONE')} lang={language} user={user} updateUser={updateUser} onNotify={notify} />;
    if (subPage === 'WITHDRAW') return <Withdraw onBack={() => setSubPage('NONE')} lang={language} user={user} updateUser={updateUser} onNotify={notify} />;
    if (subPage === 'TUTORIAL') return <Tutorial onBack={() => setSubPage('NONE')} lang={language} />;
    if (subPage === 'COMPANY') return <Company onBack={() => setSubPage('NONE')} lang={language} />;
    if (subPage === 'ABOUT') return <About onBack={() => setSubPage('NONE')} lang={language} />;
    if (subPage === 'TEAM_HISTORY') return <TeamHistory onBack={() => setSubPage('NONE')} lang={language} onNotify={notify} user={user} />;
    if (subPage === 'CERTIFICATE') return <Certificate onBack={() => setSubPage('NONE')} lang={language} user={user} />;
    if (subPage === 'CONTRACT') return <Contract onBack={() => setSubPage('NONE')} lang={language} user={user} />;
    if (subPage === 'OFFER_LETTER') return <OfferLetter onBack={() => setSubPage('NONE')} lang={language} user={user} />;
    if (subPage === 'CONFIG') return <Config onBack={() => setSubPage('NONE')} lang={language} user={user} updateUser={updateUser} onNotify={notify} onLogout={handleLogout} />;
    
    switch (activeTab) {
      case NavItem.HOME: 
        return <Home 
          onOpenMission={() => checkLogin() && setSubPage('MISSION')}
          onOpenDeposit={() => checkLogin() && setSubPage('DEPOSIT')} 
          onOpenWithdraw={() => checkLogin() && setSubPage('WITHDRAW')} 
          onOpenTutorial={() => setSubPage('TUTORIAL')} 
          onOpenCompany={() => setSubPage('COMPANY')} 
          onOpenAbout={() => setSubPage('ABOUT')}
          lang={language} 
          onLangToggle={() => setLanguage(l => l === 'EN' ? 'BN' : 'EN')} 
          isLoggedIn={isLoggedIn} 
          onAuthClick={handleAuthClick} 
          user={user} 
          onNotify={notify}
        />;
      case NavItem.MY_WORK: return <Work onAutoBot={handleAutoBot} lang={language} user={user} updateUser={updateUser} onNotify={notify} isLoggedIn={isLoggedIn} onAuthClick={() => setShowAuthDialog(true)} />;
      case NavItem.VIP: return <Vip lang={language} user={user} updateUser={updateUser} onNotify={notify} isLoggedIn={isLoggedIn} />;
      case NavItem.MY_TEAM: return <Team lang={language} user={user} onOpenHistory={() => setSubPage('TEAM_HISTORY')} onNotify={notify} isLoggedIn={isLoggedIn} />;
      case NavItem.DASHBOARD: return <Stat 
          lang={language} 
          user={user} 
          onNotify={notify} 
          isLoggedIn={isLoggedIn}
          onOpenCertificate={() => setSubPage('CERTIFICATE')} 
          onOpenContract={() => setSubPage('CONTRACT')}
          onOpenOfferLetter={() => setSubPage('OFFER_LETTER')} 
        />;
      default: return null;
    }
  };

  return (
    <div className="app-container galaxy-bg overflow-hidden">
      
      {/* STARTUP OFFER POPUP */}
      {showOfferPopup && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
           <div className="w-full max-w-sm relative glass border border-amber-500/30 rounded-[2.5rem] p-0 overflow-hidden shadow-[0_0_60px_rgba(245,158,11,0.2)] animate-in zoom-in-95 duration-500">
              
              {/* Decorative Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-500/20 rounded-full blur-[50px]"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-600/20 rounded-full blur-[50px]"></div>

              <div className="p-8 pt-10 text-center relative z-10">
                 <button 
                   onClick={() => setShowOfferPopup(false)}
                   className="absolute top-4 right-4 p-2 rounded-full bg-black/40 border border-white/10 text-white/60 hover:text-white"
                 >
                   <X className="w-5 h-5" />
                 </button>

                 <div className="w-20 h-20 mx-auto bg-gradient-to-br from-amber-400 to-orange-600 rounded-3xl flex items-center justify-center shadow-xl mb-6 rotate-12 border-2 border-white/20">
                    <Gift className="w-10 h-10 text-white animate-bounce" />
                 </div>

                 <h2 className="text-2xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200 mb-2 drop-shadow-sm">
                   {language === 'EN' ? 'Limited Time Offer' : 'সীমিত সময়ের অফার'}
                 </h2>
                 
                 <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
                    <p className="text-sm font-bold text-white leading-relaxed">
                       {language === 'EN' ? 'Buy VIP 1 (Assistant) and get ' : 'VIP 1 (Assistant) কিনলে '}
                       <span className="text-amber-400 font-black">৳1,000 Auto Task</span>
                       {language === 'EN' ? ' completely FREE!' : ' একদম ফ্রি!'}
                    </p>
                 </div>

                 <button 
                   onClick={() => {
                     setShowOfferPopup(false);
                     if (checkLogin()) {
                       setActiveTab(NavItem.VIP);
                       setSubPage('NONE');
                     }
                   }}
                   className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-black font-black uppercase tracking-widest shadow-xl flex items-center justify-center space-x-2 active:scale-95 transition-transform"
                 >
                    <Sparkles className="w-4 h-4" />
                    <span>{language === 'EN' ? 'CLAIM OFFER' : 'অফার নিন'}</span>
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Auto Task Processing Overlay */}
      {isBotRunning && (
        <div className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center">
          <div className="relative w-32 h-32 mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin"></div>
            <div className="absolute inset-4 rounded-full border-4 border-cyan-500/20 border-b-cyan-500 animate-spin-slow"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Cpu className="w-12 h-12 text-blue-500 animate-pulse" />
            </div>
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-widest mb-2">AI AUTO TASK</h2>
          <p className="text-blue-400 text-xs font-bold uppercase tracking-wider h-4">{botStatus}</p>
          
          <div className="w-full max-w-[240px] h-1.5 bg-slate-900 rounded-full mt-10 overflow-hidden border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300"
              style={{ width: `${botProgress}%` }}
            ></div>
          </div>
          <p className="text-slate-500 text-[10px] font-bold mt-4 tracking-[0.3em]">{botProgress}% SYNCED</p>
        </div>
      )}

      {/* Centered Dialogue Notifications */}
      <div className="fixed inset-0 z-[500] pointer-events-none flex flex-col items-center justify-center p-6 space-y-4">
        {toasts.map(toast => (
          <div key={toast.id} className="animate-in fade-in zoom-in-95 slide-in-from-bottom-10 duration-500 pointer-events-auto">
            <div className={`p-6 rounded-[2rem] glass border shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex flex-col items-center text-center max-w-[280px] ${
              toast.type === 'SUCCESS' ? 'border-emerald-500/30' : 
              toast.type === 'ERROR' ? 'border-rose-500/30' : 'border-blue-500/30'
            }`}>
              <div className={`p-4 rounded-2xl mb-4 ${
                toast.type === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-500' : 
                toast.type === 'ERROR' ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-500'
              }`}>
                {toast.type === 'SUCCESS' && <CheckCircle2 className="w-10 h-10" />}
                {toast.type === 'ERROR' && <XCircle className="w-10 h-10" />}
                {toast.type === 'INFO' && <Info className="w-10 h-10" />}
                {toast.type === 'WARNING' && <AlertTriangle className="w-10 h-10" />}
              </div>
              <h4 className="text-sm font-black uppercase tracking-widest text-white mb-2">
                {toast.type === 'ERROR' ? 'Error' : toast.type === 'SUCCESS' ? 'Success' : 'Message'}
              </h4>
              <p className="text-[11px] font-bold text-slate-400 leading-relaxed uppercase">{toast.message}</p>
              <button 
                onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                className="mt-6 p-2 rounded-full bg-slate-900 border border-white/5 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isRefreshing && (
        <div className="fixed inset-0 z-[600] bg-black/60 backdrop-blur-md flex items-center justify-center">
          <div className="bg-blue-600 p-5 rounded-[2rem] shadow-2xl animate-spin">
            <RefreshCw className="w-8 h-8 text-white" />
          </div>
        </div>
      )}

      <div ref={scrollRef} className="scroll-content">{renderPage()}</div>

      {subPage === 'NONE' && (
        <div className={`transition-all duration-500 ease-in-out fixed bottom-0 left-0 right-0 z-40 ${isNavVisible ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0 pointer-events-none'}`}>
          <BottomNavigation activeTab={activeTab} lang={language} onTabChange={handleTabChange} />
        </div>
      )}
      
      {activeTab === NavItem.HOME && subPage === 'NONE' && isNavVisible && (
        <>
          {isLoggedIn && (
            <div className="fixed right-[10px] bottom-[80px] z-[999] animate-in slide-in-from-right duration-500">
               <button 
                onClick={handleLogout}
                className="bg-gradient-to-r from-rose-600 to-red-600 text-white p-4 rounded-2xl shadow-2xl border border-white/10 active:scale-95 transition-all flex items-center justify-center group"
              >
                <LogOut className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          )}
        </>
      )}

      <AuthDialog 
        isOpen={showAuthDialog} 
        onClose={() => setShowAuthDialog(false)} 
        onAuthSubmit={handleAuthSubmit} 
        lang={language} 
      />
    </div>
  );
};

export default App;
