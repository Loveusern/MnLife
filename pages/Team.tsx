
import React, { useState, useMemo, useEffect } from 'react';
import { Users, ShieldCheck, UserMinus, ArrowDownCircle, ArrowUpCircle, BadgePercent, Coins, UserCheck, Search, Info, Loader2 } from 'lucide-react';
import { User } from '../types';
import { getTeamMembers } from '../services/supabaseService';

interface TeamProps {
  lang: 'EN' | 'BN';
  user: User;
  onOpenHistory: () => void;
  onNotify: (msg: string, type: any) => void;
  isLoggedIn?: boolean;
}

const Team: React.FC<TeamProps> = ({ lang, user, onOpenHistory, onNotify, isLoggedIn = false }) => {
  const [activeTab, setActiveTab] = useState<'LIST'>('LIST'); 
  const [activeLevel, setActiveLevel] = useState<1 | 2 | 3>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchTeam = async () => {
      if (!isLoggedIn || !user.referralCode) {
        setTeamMembers([]);
        return;
      }
      setIsLoading(true);
      // Currently only fetching Level 1 members (Direct Referrals)
      // Level 2/3 would require recursive queries which is complex for now
      // so we will show L1 for now.
      if (activeLevel === 1) {
        const members = await getTeamMembers(user.referralCode);
        setTeamMembers(members);
      } else {
        // Placeholder for future implementation of L2/L3
        setTeamMembers([]); 
      }
      setIsLoading(false);
    };

    fetchTeam();
  }, [isLoggedIn, user.referralCode, activeLevel]);

  const dict = {
    EN: {
      team: 'Team List',
      history: 'Earning History',
      totalTeam: 'Total Team',
      vip: 'VIP',
      nonVip: 'Non-VIP',
      teamDeposit: 'Deposit',
      teamWithdraw: 'Withdraw',
      referCommission: 'Ref Commission',
      taskCommission: 'Task Commission',
      todayRefer: 'Today Ref',
      level: 'Level',
      users: 'Users',
      empty: 'No members found',
      searchPlaceholder: 'Search UID or Phone...',
      guestMsg: 'Login to view your team',
      commissionRate: 'Commission Rate',
      autoReward: 'Auto Task Reward',
      contribution: 'Contribution',
      loading: 'Loading Team Data...'
    },
    BN: {
      team: 'টিম লিস্ট',
      history: 'আয়ের হিস্ট্রি',
      totalTeam: 'মোট টিম',
      vip: 'ভিআইপি',
      nonVip: 'নন ভিআইপি',
      teamDeposit: 'ডিপোজিট',
      teamWithdraw: 'উইথড্র',
      referCommission: 'রেফার কমিশন',
      taskCommission: 'টাস্ক কমিশন',
      todayRefer: 'টুডেয় রেফার',
      level: 'লেভেল',
      users: 'মেম্বার',
      empty: 'কোন মেম্বার পাওয়া যায়নি',
      searchPlaceholder: 'আইডি বা ফোন দিয়ে খুঁজুন...',
      guestMsg: 'আপনার টিম দেখতে লগইন করুন',
      commissionRate: 'কমিশন রেট',
      autoReward: 'অটো টাস্ক রিওয়ার্ড',
      contribution: 'অবদান',
      loading: 'টিম ডাটা লোড হচ্ছে...'
    }
  };

  const levelInfo = [
    { lvl: 1, ref: '30%', task: '12%' }, 
    { lvl: 2, ref: '8%', task: '4%' },  
    { lvl: 3, ref: '4%', task: '2%' }   
  ];

  const filteredMembers = teamMembers.filter(m => {
    const isSearchMatch = (m.name || 'User').toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.uid.includes(searchQuery) || 
                          m.phone.includes(searchQuery);
    return isSearchMatch;
  });

  const handleHistoryClick = () => {
    if (!isLoggedIn) {
      onNotify(lang === 'EN' ? 'Please login first' : 'দয়া করে লগইন করুন', 'INFO');
      return;
    }
    onOpenHistory();
  };

  return (
    <div className="min-h-full pb-24 text-white p-4 space-y-4">
      <div className="space-y-3">
        {/* Main Team Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="glass border border-blue-500/10 p-4 rounded-2xl flex flex-col items-center shadow-lg bg-blue-500/5">
            <Users className="w-5 h-5 text-blue-500 mb-1" />
            <p className="text-sm font-black">{isLoggedIn ? user.teamCount : '---'}</p>
            <p className="text-[7px] font-bold text-slate-500 uppercase mt-1 tracking-tight">{dict[lang].totalTeam}</p>
          </div>
          <div className="glass border border-blue-500/10 p-4 rounded-2xl flex flex-col items-center shadow-lg">
            <ShieldCheck className="w-5 h-5 text-cyan-400 mb-1" />
            <p className="text-sm font-black">{isLoggedIn ? user.vipTeamCount : '---'}</p>
            <p className="text-[7px] font-bold text-slate-500 uppercase mt-1 tracking-tight">{dict[lang].vip}</p>
          </div>
          <div className="glass border border-blue-500/10 p-4 rounded-2xl flex flex-col items-center shadow-lg">
            <UserMinus className="w-5 h-5 text-slate-500 mb-1" />
            <p className="text-sm font-black">{isLoggedIn ? user.nonVipTeamCount : '---'}</p>
            <p className="text-[7px] font-bold text-slate-500 uppercase mt-1 tracking-tight">{dict[lang].nonVip}</p>
          </div>
        </div>

        {/* Secondary Stats */}
        <div className="grid grid-cols-2 gap-2">
          <div className="glass border border-blue-500/10 p-4 rounded-2xl flex items-center justify-center space-x-3">
            <ArrowDownCircle className="w-5 h-5 text-emerald-500" />
            <div className="text-left">
              <p className="text-xs font-black leading-none">৳ {isLoggedIn ? user.teamDeposit.toFixed(0) : '---'}</p>
              <p className="text-[7px] font-bold text-slate-500 uppercase tracking-tight">{dict[lang].teamDeposit}</p>
            </div>
          </div>
          <div className="glass border border-blue-500/10 p-4 rounded-2xl flex items-center justify-center space-x-3">
            <ArrowUpCircle className="w-5 h-5 text-amber-500" />
            <div className="text-left">
              <p className="text-xs font-black leading-none">৳ {isLoggedIn ? user.teamWithdraw.toFixed(0) : '---'}</p>
              <p className="text-[7px] font-bold text-slate-500 uppercase tracking-tight">{dict[lang].teamWithdraw}</p>
            </div>
          </div>
        </div>

        {/* Commission Stats */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: dict[lang].referCommission, val: isLoggedIn ? user.teamReferCommission : '---', icon: BadgePercent, col: 'text-blue-500' },
            { label: dict[lang].taskCommission, val: isLoggedIn ? user.teamTaskCommission : '---', icon: Coins, col: 'text-cyan-400' },
            { label: dict[lang].todayRefer, val: isLoggedIn ? user.todayReferCount : '---', icon: UserCheck, col: 'text-emerald-500' }
          ].map((s, i) => (
            <div key={i} className="glass border border-blue-500/10 p-4 rounded-2xl flex flex-col items-center text-center">
              <s.icon className={`w-4 h-4 ${s.col} mb-1`} />
              <p className="text-xs font-black">{typeof s.val === 'number' ? `৳ ${s.val}` : s.val}</p>
              <p className="text-[6px] font-black text-slate-500 uppercase mt-1 leading-none">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass border border-blue-500/10 p-1.5 rounded-2xl flex">
        <button 
          onClick={() => setActiveTab('LIST')} 
          className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg`}
        >
          {dict[lang].team}
        </button>
        <button 
          onClick={handleHistoryClick} 
          className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-slate-500 hover:text-white`}
        >
          {dict[lang].history}
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input type="text" placeholder={dict[lang].searchPlaceholder} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-11 pr-4 text-[11px] font-medium text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700" />
      </div>
      
      {/* Levels and Member List */}
      <div className="space-y-4 pb-12">
        <div className="flex space-x-2">
          {levelInfo.map((info) => (
            <button 
              key={info.lvl} 
              onClick={() => setActiveLevel(info.lvl as any)} 
              className={`flex-1 py-3 rounded-xl border transition-all flex flex-col items-center justify-center ${activeLevel === info.lvl ? 'bg-gradient-to-r from-blue-600 to-cyan-600 border-blue-500 shadow-xl' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
            >
              <span className="text-[9px] font-black uppercase tracking-tighter">{dict[lang].level} {info.lvl}</span>
              <span className="text-sm font-black text-white leading-none mt-1">
                {isLoggedIn ? (user[`level${info.lvl}Count` as keyof User] || 0) : '---'}
              </span>
              <div className="mt-2 flex flex-col items-center space-y-0.5">
                 <span className={`text-[7px] font-bold opacity-70 uppercase tracking-tighter ${activeLevel === info.lvl ? 'text-white' : 'text-emerald-400'}`}>Refer: {info.ref}</span>
                 <span className={`text-[7px] font-bold opacity-70 uppercase tracking-tighter ${activeLevel === info.lvl ? 'text-white' : 'text-blue-400'}`}>Task: {info.task}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-3">
            {isLoggedIn ? (
               isLoading ? (
                 <div className="text-center py-20 flex flex-col items-center">
                   <Loader2 className="w-6 h-6 animate-spin text-blue-500 mb-2" />
                   <p className="text-xs font-black uppercase tracking-widest">{dict[lang].loading}</p>
                 </div>
               ) : (
                 filteredMembers.length > 0 ? (
                    filteredMembers.map((member) => (
                      <div key={member.uid} className="glass p-4 rounded-[1.5rem] border border-blue-500/10 shadow-lg group">
                         <div className="flex items-center justify-between mb-3 pb-3 border-b border-white/5">
                           <div className="flex items-center space-x-3">
                             <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center overflow-hidden">
                                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${member.avatar || member.uid}`} className="w-7 h-7" alt="av" />
                             </div>
                             <div className="text-left">
                               <h4 className="text-xs font-bold leading-none">{member.name}</h4>
                               <p className="text-[8px] font-black text-slate-500 mt-1 uppercase">UID: {member.uid}</p>
                             </div>
                           </div>
                           <div className="bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-lg">
                             <span className="text-[9px] font-black text-blue-500 uppercase">{member.vipLevel}</span>
                           </div>
                         </div>
                         
                         <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                               <p className="text-[7px] font-black text-slate-500 uppercase tracking-widest">{lang === 'EN' ? 'Today Work' : 'আজকের কাজ'}</p>
                               <div className="flex items-center space-x-1.5">
                                  <Coins className="w-3 h-3 text-emerald-500" />
                                  <p className="text-[10px] font-black text-white">৳ {member.todayEarnings.toFixed(1)}</p>
                               </div>
                            </div>
                            <div className="space-y-1 text-right">
                               <p className="text-[7px] font-black text-slate-500 uppercase tracking-widest">{dict[lang].contribution}</p>
                               <div className="flex items-center justify-end space-x-1.5">
                                  <BadgePercent className="w-3 h-3 text-blue-500" />
                                  <p className="text-[10px] font-black text-blue-500">৳ 0.00</p>
                               </div>
                            </div>
                         </div>
                         
                         <div className="mt-2 text-right">
                            <p className="text-[7px] font-bold text-slate-600 uppercase tracking-widest">Joined: {new Date(member.joinDate).toLocaleDateString()}</p>
                         </div>
                      </div>
                    ))
                 ) : (
                     <div className="text-center py-20 opacity-30 text-xs font-black uppercase tracking-widest">{dict[lang].empty}</div>
                 )
               )
            ) : (
              <div className="text-center py-20 opacity-30 text-xs font-black uppercase tracking-widest">{dict[lang].guestMsg}</div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Team;
