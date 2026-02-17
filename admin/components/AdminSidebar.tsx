
import React from 'react';
import { LayoutDashboard, Users, CreditCard, Settings, LogOut } from 'lucide-react';

interface AdminSidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activePage, onNavigate, onLogout }) => {
  const menuItems = [
    { id: 'DASHBOARD', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'USERS', icon: Users, label: 'User Management' },
    { id: 'WITHDRAWALS', icon: CreditCard, label: 'Withdrawals' },
    { id: 'SETTINGS', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-16 md:w-64 bg-slate-950 border-r border-blue-900/20 flex flex-col h-full">
      <div className="p-4 flex items-center justify-center md:justify-start space-x-3 border-b border-blue-900/20 mb-4">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-black text-white">A</div>
        <span className="hidden md:block font-bold text-white tracking-widest">ADMIN</span>
      </div>

      <div className="flex-1 space-y-2 px-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${
              activePage === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'text-slate-500 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="hidden md:block text-xs font-bold uppercase tracking-wide">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-blue-900/20">
        <button 
          onClick={onLogout}
          className="w-full flex items-center space-x-3 p-3 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="hidden md:block text-xs font-bold uppercase tracking-wide">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
