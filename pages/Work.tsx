
import React, { useState, useEffect, useRef } from 'react';
import { Zap, ListFilter, History, Timer, Wallet, Target, CheckCircle, ArrowRightCircle, MapPin, X, Upload, ExternalLink, Camera, Clock, Bot, Calendar, Play, ArrowLeft } from 'lucide-react';
import { Language, User, Task, PendingTask } from '../types';

interface WorkProps {
  lang: Language;
  user: User;
  updateUser: (updates: Partial<User>) => void;
  onNotify: (msg: string, type: any) => void;
  isLoggedIn?: boolean;
  onAutoBot: () => void;
  onAuthClick: () => void;
}

const ResetCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const nextReset = new Date();
      nextReset.setHours(24, 0, 0, 0);
      
      const diff = nextReset.getTime() - now.getTime();
      
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft(
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return <>{timeLeft || '00:00:00'}</>;
};

const Work: React.FC<WorkProps> = ({ lang, user, updateUser, onNotify, isLoggedIn = false, onAutoBot, onAuthClick }) => {
  const [activeSubTab, setActiveSubTab] = useState<'ALL' | 'HISTORY'>('ALL');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBotPanel, setShowBotPanel] = useState(false);
  const [pendingTasks, setPendingTasks] = useState<PendingTask[]>(() => {
    const saved = localStorage.getItem('hnylf_pending_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem('hnylf_pending_tasks', JSON.stringify(pendingTasks));
  }, [pendingTasks]);

  const dict = {
    EN: {
      pending: 'AVAILABLE TASKS',
      logs: 'TASK HISTORY',
      tasks: 'Tasks',
      remain: 'Remain',
      done: 'Done',
      reward: 'Reward',
      reset: 'Reset',
      energy: 'Today Task Earn',
      empty: 'No activity found.',
      taskTitle: 'Google Map Review',
      taskDesc: 'Please visit the location link, give a 5-star rating and write a positive review. Upload the screenshot below for verification.',
      success: 'Submission Received! Reward pending verification.',
      limit: 'Limit Reached',
      upload: 'Upload Screenshot',
      submit: 'SUBMIT TASK',
      openMap: 'Open Google Maps',
      details: 'Task Details',
      pendingStatus: 'Under Review',
      completedStatus: 'Verified',
      botTitle: 'AI AUTO TASK',
      botSubtitle: 'Automated Task System',
      botPrice: 'Bot Price',
      botTime: 'Task Complete Time',
      botExp: 'Bot Exp Time',
      botStatus: 'Status',
      active: 'ACTIVATED',
      inactive: 'NOT ACTIVE',
      buyBot: 'BUY NOW',
      startBot: 'START AUTO TASK',
      instant: 'Instant',
      vipLife: 'VIP Lifetime',
      botReward: 'Total Daily Reward'
    },
    BN: {
      pending: 'আভেইলেবল টাস্ক',
      logs: 'টাস্ক হিস্ট্রি',
      tasks: 'টাস্ক',
      remain: 'বাকি',
      done: 'সম্পন্ন',
      reward: 'পুরস্কার',
      reset: 'রিসেট',
      energy: 'টুডেয় টাস্ক আরন',
      empty: 'কোন তথ্য নেই।',
      taskTitle: 'গুগল ম্যাপ রিভিউ',
      taskDesc: 'দয়া করে নিচের লিঙ্কে গিয়ে ৫-স্টার রেটিং দিন এবং একটি ভালো রিভিউ লিখুন। ভেরিফিকেশনের জন্য স্ক্রিনশট আপলোড করুন।',
      success: 'টাস্ক জমা হয়েছে! ভেরিফিকেশন পেন্ডিং আছে।',
      limit: 'লিমিট শেষ হয়েছে',
      upload: 'স্ক্রিনশট আপলোড করুন',
      submit: 'জমা দিন',
      openMap: 'ম্যাপ ওপেন করুন',
      details: 'টাস্ক বিস্তারিত',
      pendingStatus: 'রিভিউধীন',
      completedStatus: 'যাচাইকৃত',
      botTitle: 'এআই অটো টাস্ক',
      botSubtitle: 'স্বয়ংক্রিয় টাস্ক সিস্টেম',
      botPrice: 'বট এর দাম',
      botTime: 'টাস্ক সম্পন্ন সময়',
      botExp: 'বট এর মেয়াদ',
      botStatus: 'অবস্থা',
      active: 'চালু আছে',
      inactive: 'বন্ধ আছে',
      buyBot: 'এখনই কিনুন',
      startBot: 'টাস্ক শুরু করুন',
      instant: 'তাৎক্ষণিক',
      vipLife: 'ভিআইপি মেয়াদ পর্যন্ত',
      botReward: 'মোট দৈনিক পুরস্কার'
    }
  };

  const getVipTaskLimit = () => {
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

  const taskLimit = getVipTaskLimit();
  const rewardPerTask = getRewardPerTask();
  const remainTasks = Math.max(0, taskLimit - user.tasksCompletedToday);
  const totalDailyReward = taskLimit * rewardPerTask;
  const botPrice = 1000;

  const handleTaskClick = (task: Task) => {
    if (!isLoggedIn) {
      onAuthClick();
      return;
    }
    if (user.tasksCompletedToday >= taskLimit) {
      onNotify(dict[lang].limit, 'WARNING');
      return;
    }
    setSelectedTask(task);
  };

  const handleBotPanelOpen = () => {
    if (!isLoggedIn) {
      onAuthClick();
      return;
    }
    setShowBotPanel(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFinalSubmit = () => {
    if (!screenshot) {
      onNotify(lang === 'EN' ? 'Please upload a screenshot' : 'অনুগ্রহ করে স্ক্রিনশট আপলোড করুন', 'WARNING');
      return;
    }

    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const newTask: PendingTask = {
        ...selectedTask!,
        status: 'PENDING',
        submittedAt: new Date().toLocaleString(),
        screenshot: screenshot
      };

      setPendingTasks(prev => [newTask, ...prev]);
      
      updateUser({
        tasksCompletedToday: user.tasksCompletedToday + 1
      });

      setIsSubmitting(false);
      setSelectedTask(null);
      setScreenshot(null);
      onNotify(dict[lang].success, 'SUCCESS');
      setActiveSubTab('HISTORY');
    }, 1500);
  };

  const handleBuyBot = () => {
    if (user.balance < botPrice) {
      onNotify(lang === 'EN' ? 'Insufficient Balance' : 'পর্যাপ্ত ব্যালেন্স নেই', 'ERROR');
      return;
    }
    updateUser({
      balance: user.balance - botPrice,
      hasBot: true
    });
    onNotify(lang === 'EN' ? 'Auto Task Activated Successfully!' : 'অটো টাস্ক সফলভাবে চালু হয়েছে!', 'SUCCESS');
  };

  const handleStartBot = () => {
    setShowBotPanel(false);
    onAutoBot();
  };

  const stats = [
    { label: dict[lang].tasks, value: isLoggedIn ? taskLimit.toString() : "---", icon: ListFilter, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: dict[lang].remain, value: isLoggedIn ? remainTasks.toString() : "---", icon: Target, color: 'text-slate-400', bg: 'bg-slate-800' },
    { label: dict[lang].done, value: isLoggedIn ? user.tasksCompletedToday.toString() : "---", icon: CheckCircle, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: dict[lang].reward, value: isLoggedIn ? `৳ ${user.todayEarnings.toFixed(1)}` : "---", icon: Wallet, color: 'text-slate-400', bg: 'bg-slate-800' },
    { label: dict[lang].reset, value: <ResetCountdown />, icon: Timer, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: dict[lang].energy, value: isLoggedIn ? `৳ ${user.balance.toFixed(0)}` : "---", icon: Zap, color: 'text-slate-400', bg: 'bg-slate-800' },
  ];

  const availableTasks: Task[] = Array.from({ length: 15 }).map((_, i) => ({
    id: `task-${i}`,
    title: `${dict[lang].taskTitle} #${i + 101}`,
    description: dict[lang].taskDesc,
    reward: user.vipLevel === 'DIRECTOR' ? 30 : (user.vipLevel === 'MANAGER' ? 20 : 10),
    mapLink: 'https://maps.google.com'
  }));

  const filteredAvailableTasks = availableTasks.filter(task => !pendingTasks.some(p => p.id === task.id));

  return (
    <div className="min-h-full pb-20 text-white">
      {/* Added Header with Bot Button */}
      <div className="px-5 py-4 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-blue-500/10">
        <div>
           <h2 className="text-lg font-black uppercase tracking-tight text-white">{lang === 'EN' ? 'Task Center' : 'টাস্ক সেন্টার'}</h2>
           <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{lang === 'EN' ? 'Complete & Earn' : 'কাজ করুন ও আয় করুন'}</p>
        </div>
        <button 
          onClick={handleBotPanelOpen}
          className="px-4 py-2 rounded-xl border border-blue-500/30 bg-blue-600/10 text-blue-400 active:scale-90 transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)] animate-pulse flex items-center space-x-2"
        >
          <Bot className="w-5 h-5" />
          <span className="text-[10px] font-black uppercase">AUTO TASK</span>
        </button>
      </div>

      <div className="p-4 grid grid-cols-3 gap-3">
        {stats.map((stat, i) => (
          <div key={i} className="glass border border-blue-500/10 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className={`p-2 rounded-lg ${stat.bg} ${stat.color} mb-2`}>
              <stat.icon className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold leading-none">{stat.value}</div>
            <p className="text-[7px] font-bold text-slate-500 uppercase tracking-widest mt-1.5 leading-none">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="px-4 mt-3">
        <div className="p-1 rounded-2xl bg-slate-950 glass border border-blue-500/10 flex">
          <button onClick={() => setActiveSubTab('ALL')} className={`flex-1 py-3 rounded-xl flex items-center justify-center space-x-2 transition-all ${activeSubTab === 'ALL' ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg font-bold' : 'text-slate-500'}`}>
            <ListFilter className="w-4 h-4" />
            <span className="text-[10px] uppercase font-bold">{dict[lang].pending}</span>
          </button>
          <button onClick={() => setActiveSubTab('HISTORY')} className={`flex-1 py-3 rounded-xl flex items-center justify-center space-x-2 transition-all ${activeSubTab === 'HISTORY' ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg font-bold' : 'text-slate-500'}`}>
            <History className="w-4 h-4" />
            <span className="text-[10px] uppercase font-bold">{dict[lang].logs}</span>
          </button>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-3 pb-12">
        {activeSubTab === 'ALL' ? (
          filteredAvailableTasks.slice(0, 10).map((task) => (
            <div 
              key={task.id} 
              onClick={() => handleTaskClick(task)}
              className="p-4 rounded-2xl glass border border-blue-500/10 flex items-center justify-between shadow-md active:scale-[0.98] transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-blue-500 border border-blue-500/20 bg-slate-900 group-hover:bg-blue-500/10 transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold leading-none uppercase">{task.title}</h4>
                  <p className="text-[10px] font-bold text-blue-400 mt-1">৳ {isLoggedIn ? task.reward.toFixed(2) : '??.??'}</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-2 rounded-lg shadow-lg">
                <ArrowRightCircle className="w-5 h-5" />
              </div>
            </div>
          ))
        ) : (
          <div className="space-y-3">
            {isLoggedIn && pendingTasks.length > 0 ? (
              pendingTasks.map((task, idx) => (
                <div key={idx} className="glass p-4 rounded-2xl border border-blue-500/5 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-slate-500" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-bold leading-none uppercase">{task.title}</h4>
                      <p className="text-[9px] font-bold text-slate-600 mt-1 uppercase tracking-tighter">{task.submittedAt}</p>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-md text-[8px] font-bold uppercase tracking-widest ${
                    task.status === 'PENDING' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                  }`}>
                    {task.status === 'PENDING' ? dict[lang].pendingStatus : dict[lang].completedStatus}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 opacity-30 text-xs font-bold uppercase tracking-widest">
                {dict[lang].empty}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Task Details Modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 backdrop-blur-md bg-black/60">
          <div className="w-full max-w-sm glass border border-blue-500/20 rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-blue-500/10 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-widest text-blue-500">{dict[lang].details}</h3>
              <button onClick={() => { setSelectedTask(null); setScreenshot(null); }} className="p-2 rounded-full hover:bg-white/5 transition-colors">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto">
              <div className="space-y-2">
                <h2 className="text-lg font-bold uppercase leading-tight">{selectedTask.title}</h2>
                <div className="flex items-center space-x-2 text-blue-400">
                  <Wallet className="w-4 h-4" />
                  <span className="text-sm font-bold">৳ {selectedTask.reward.toFixed(2)}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                {selectedTask.description}
              </p>

              <a 
                href={selectedTask.mapLink} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center space-x-3 w-full bg-slate-900 border border-blue-500/20 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-blue-400 active:scale-95 transition-all shadow-xl"
              >
                <MapPin className="w-4 h-4" />
                <span>{dict[lang].openMap}</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <div className="space-y-3">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">{dict[lang].upload}</p>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-video w-full rounded-2xl border-2 border-dashed border-blue-500/20 bg-slate-950 flex flex-col items-center justify-center space-y-2 cursor-pointer relative overflow-hidden group"
                >
                  {screenshot ? (
                    <img src={screenshot} className="w-full h-full object-cover" alt="Task Proof" />
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                        <Camera className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-600 uppercase">Click to browse</span>
                    </>
                  )}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept="image/*"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button 
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className={`w-full py-4 rounded-2xl font-bold text-[11px] uppercase tracking-widest transition-all shadow-xl flex items-center justify-center space-x-2 ${
                  isSubmitting ? 'bg-slate-800 text-slate-500' : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white active:scale-95'
                }`}
              >
                {isSubmitting ? <Clock className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                <span>{isSubmitting ? 'PROCESSING...' : dict[lang].submit}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AUTO BOT PANEL OVERLAY */}
      {showBotPanel && (
        <div className="fixed inset-0 z-[100] bg-black text-white galaxy-bg animate-in slide-in-from-right duration-300 flex flex-col">
          <div className="flex items-center space-x-4 p-6 sticky top-0 bg-black/50 backdrop-blur-xl z-20">
            <button 
              onClick={() => setShowBotPanel(false)} 
              className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-blue-500" />
            </button>
            <div>
              <h2 className="text-lg font-black uppercase tracking-tight leading-none">{dict[lang].botTitle}</h2>
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">{dict[lang].botSubtitle}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 pt-0 space-y-6">
            <div className="w-full aspect-square max-w-[200px] mx-auto relative flex items-center justify-center my-6">
               <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping opacity-20"></div>
               <div className="w-full h-full rounded-full border border-blue-500/30 flex items-center justify-center glass shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                  <Bot className={`w-24 h-24 ${user.hasBot ? 'text-emerald-500' : 'text-blue-500'} animate-pulse`} />
               </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Bot Price */}
              <div className="bg-gradient-to-br from-blue-900/60 to-slate-950 border border-blue-500/30 p-4 rounded-[1.5rem] flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-12 h-12 bg-blue-500/10 rounded-full blur-xl -mr-4 -mt-4 pointer-events-none"></div>
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mb-3 text-blue-400">
                   <Wallet className="w-5 h-5" />
                </div>
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{dict[lang].botPrice}</p>
                <p className="text-lg font-black text-white">৳ {botPrice}</p>
              </div>

              {/* Bot Time */}
              <div className="bg-gradient-to-br from-purple-900/60 to-slate-950 border border-purple-500/30 p-4 rounded-[1.5rem] flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-12 h-12 bg-purple-500/10 rounded-full blur-xl -mr-4 -mt-4 pointer-events-none"></div>
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mb-3 text-purple-400">
                   <Clock className="w-5 h-5" />
                </div>
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{dict[lang].botTime}</p>
                <p className="text-sm font-black text-white uppercase tracking-wider">{dict[lang].instant}</p>
              </div>

              {/* Bot Validity */}
              <div className="bg-gradient-to-br from-cyan-900/60 to-slate-950 border border-cyan-500/30 p-4 rounded-[1.5rem] flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-12 h-12 bg-cyan-500/10 rounded-full blur-xl -mr-4 -mt-4 pointer-events-none"></div>
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mb-3 text-cyan-400">
                   <Calendar className="w-5 h-5" />
                </div>
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{dict[lang].botExp}</p>
                <p className="text-sm font-black text-white uppercase tracking-wider">{dict[lang].vipLife}</p>
              </div>
              
              {/* Bot Status */}
              <div className={`bg-gradient-to-br ${user.hasBot ? 'from-emerald-900/60 border-emerald-500/30' : 'from-rose-900/60 border-rose-500/30'} to-slate-950 border p-4 rounded-[1.5rem] flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden`}>
                 <div className={`absolute top-0 right-0 w-12 h-12 rounded-full blur-xl -mr-4 -mt-4 pointer-events-none ${user.hasBot ? 'bg-emerald-500/10' : 'bg-rose-500/10'}`}></div>
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${user.hasBot ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    <Zap className="w-5 h-5" />
                 </div>
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{dict[lang].botStatus}</p>
                 <p className={`text-sm font-black uppercase tracking-wider ${user.hasBot ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {user.hasBot ? dict[lang].active : dict[lang].inactive}
                 </p>
              </div>
            </div>

            <div className="pt-6">
              {!user.hasBot ? (
                <button 
                  onClick={handleBuyBot}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] active:scale-95 transition-all shadow-xl flex items-center justify-center space-x-3"
                >
                  <Wallet className="w-4 h-4" />
                  <span>{dict[lang].buyBot} - ৳{botPrice}</span>
                </button>
              ) : (
                <button 
                  onClick={handleStartBot}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 py-4 rounded-2xl text-[11px] font-black text-white uppercase tracking-[0.3em] active:scale-95 transition-all shadow-xl flex items-center justify-center space-x-3 border border-white/10"
                >
                  <Play className="w-4 h-4" />
                  <span>{dict[lang].startBot}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Work;
