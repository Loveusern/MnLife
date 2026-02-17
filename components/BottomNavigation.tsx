
import React from 'react';
import { Home, ClipboardCheck, Crown, Users, LayoutDashboard } from 'lucide-react';
import { NavItem, Language } from '../types';

interface BottomNavigationProps {
  activeTab: NavItem;
  lang: Language;
  onTabChange: (tab: NavItem) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, lang, onTabChange }) => {
  const dict = {
    EN: { HOME: 'HOME', WORK: 'WORK', VIP: 'VIP', TEAM: 'TEAM', STAT: 'STAT' },
    BN: { HOME: 'হোম', WORK: 'কাজ', VIP: 'ভিআইপি', TEAM: 'দল', STAT: 'হিসাব' }
  };

  return (
    <div className="max-w-md mx-auto px-4 pb-4">
      <nav className="backdrop-blur-3xl bg-slate-950/90 border border-blue-500/10 rounded-[2rem] h-18 flex items-center justify-around shadow-2xl relative">
        
        <button
          onClick={() => onTabChange(NavItem.HOME)}
          className={`flex flex-col items-center justify-center space-y-1 w-12 transition-all ${
            activeTab === NavItem.HOME ? 'text-blue-500' : 'text-slate-600'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[7px] font-bold tracking-widest uppercase">{dict[lang].HOME}</span>
        </button>

        <button
          onClick={() => onTabChange(NavItem.MY_WORK)}
          className={`flex flex-col items-center justify-center space-y-1 w-12 transition-all ${
            activeTab === NavItem.MY_WORK ? 'text-blue-500' : 'text-slate-600'
          }`}
        >
          <ClipboardCheck className="w-5 h-5" />
          <span className="text-[7px] font-bold tracking-widest uppercase">{dict[lang].WORK}</span>
        </button>

        <div className="relative -top-3">
          <button
            onClick={() => onTabChange(NavItem.VIP)}
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90 border-4 border-slate-950 bg-blue-600 text-white"
          >
            <Crown className="w-7 h-7" />
          </button>
          <span className={`absolute -bottom-5 left-1/2 -translate-x-1/2 text-[7px] font-bold tracking-widest uppercase ${activeTab === NavItem.VIP ? 'text-blue-500' : 'text-slate-600'}`}>{dict[lang].VIP}</span>
        </div>

        <button
          onClick={() => onTabChange(NavItem.MY_TEAM)}
          className={`flex flex-col items-center justify-center space-y-1 w-12 transition-all ${
            activeTab === NavItem.MY_TEAM ? 'text-blue-500' : 'text-slate-600'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[7px] font-bold tracking-widest uppercase">{dict[lang].TEAM}</span>
        </button>

        <button
          onClick={() => onTabChange(NavItem.DASHBOARD)}
          className={`flex flex-col items-center justify-center space-y-1 w-12 transition-all ${
            activeTab === NavItem.DASHBOARD ? 'text-blue-500' : 'text-slate-600'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[7px] font-bold tracking-widest uppercase">{dict[lang].STAT}</span>
        </button>

      </nav>
    </div>
  );
};

export default BottomNavigation;
