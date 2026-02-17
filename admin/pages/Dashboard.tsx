
import React, { useEffect, useState } from 'react';
import { Users, DollarSign, Wallet, Activity } from 'lucide-react';
import { User } from '../../types';
import { getAllUsers } from '../../services/supabaseService';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDeposit: 0,
    totalWithdraw: 0,
    activeVip: 0
  });

  useEffect(() => {
    const loadStats = async () => {
      const users = await getAllUsers();
      const totalUsers = users.length;
      const totalDeposit = users.reduce((sum, u) => sum + (u.balance || 0), 0); // Simplified for demo
      const activeVip = users.filter(u => u.vipLevel !== 'INTERN').length;
      
      setStats({
        totalUsers,
        totalDeposit,
        totalWithdraw: 0, // Need transaction logic for this
        activeVip
      });
    };
    loadStats();
  }, []);

  const cards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'User Balances', value: `৳${stats.totalDeposit.toLocaleString()}`, icon: Wallet, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Active VIPs', value: stats.activeVip, icon: Activity, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Total Revenue', value: '৳0.00', icon: DollarSign, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-black text-white uppercase tracking-tight">Overview</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center mb-4`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{card.label}</p>
            <h3 className="text-2xl font-black text-white mt-1">{card.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
