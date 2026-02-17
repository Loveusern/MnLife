
import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, CreditCard, ChevronDown, Info, Lock } from 'lucide-react';
import { Language, User } from '../types';

interface WithdrawProps {
  onBack: () => void;
  lang: Language;
  user: User;
  updateUser: (updates: Partial<User>) => void;
  onNotify: (msg: string, type: any) => void;
}

const Withdraw: React.FC<WithdrawProps> = ({ onBack, lang, user, updateUser, onNotify }) => {
  const [amount, setAmount] = useState('');

  const handleWithdraw = () => {
    if (!user.withdrawNumber) {
      onNotify(lang === 'EN' ? 'Please set withdrawal number in profile' : 'প্রোফাইলে উত্তোলনের নাম্বার সেট করুন', 'WARNING');
      return;
    }
    const val = parseFloat(amount);
    if (isNaN(val) || val < 700) {
      onNotify(lang === 'EN' ? 'Minimum ৳ 700' : 'সর্বনিম্ন ৳ ৭০০', 'WARNING');
      return;
    }
    if (val > user.balance) {
      onNotify(lang === 'EN' ? 'Insufficient Balance' : 'পর্যাপ্ত ব্যালেন্স নেই', 'ERROR');
      return;
    }
    updateUser({ balance: user.balance - val });
    onNotify(lang === 'EN' ? 'Withdrawal Initialized' : 'উত্তোলন অনুরোধ সম্পন্ন হয়েছে', 'SUCCESS');
    onBack();
  };

  const dict = {
    EN: { title: 'PAYOUT REQUEST', balance: 'Available Balance', amount: 'Withdraw Amount', btn: 'WITHDRAW NOW', min: 'Min: ৳ 700', channel: 'Withdrawal Channel' },
    BN: { title: 'টাকা উত্তোলন', balance: 'উত্তোলনযোগ্য ব্যালেন্স', amount: 'উত্তোলনের পরিমাণ', btn: 'উইথড্র করুন', min: 'সর্বনিম্ন: ৳ ৭০০', channel: 'টাকা উত্তোলনের মাধ্যম' }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300">
      <div className="flex items-center space-x-4 mb-10">
        <button onClick={onBack} className="p-3 glass border border-blue-500/10 bg-[#020617]/50 rounded-2xl shadow-xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <h2 className="text-xl font-black tracking-tight uppercase leading-none">{dict[lang].title}</h2>
      </div>

      <div className="space-y-6">
        <div className="glass border border-blue-500/10 p-8 rounded-[3rem] bg-zinc-900/40 text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 relative z-10">{dict[lang].balance}</p>
          <h3 className="text-5xl font-black tracking-tighter text-white relative z-10">
            <span className="text-blue-500 mr-2 text-2xl drop-shadow-lg">৳</span>
            {user.balance.toFixed(2)}
          </h3>
        </div>

        <div className="space-y-4">
          <div className="glass border border-blue-500/10 p-8 rounded-[2.5rem] relative shadow-xl">
            <p className="text-[9px] font-black text-zinc-600 uppercase mb-4 tracking-widest">{dict[lang].amount}</p>
            <div className="flex items-center border-b border-zinc-800 pb-2">
               <span className="text-2xl font-black text-blue-500 mr-2">৳</span>
               <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                placeholder="0.00" 
                className="w-full bg-transparent text-4xl font-black text-white focus:outline-none placeholder:text-zinc-800" 
               />
            </div>
            <p className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.2em] mt-4 text-right leading-none">{dict[lang].min}</p>
          </div>

          <div className="glass border border-blue-500/10 p-5 rounded-[1.5rem] flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-4">
              <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20 shadow-inner">
                {user.withdrawNumber ? <Lock className="w-5 h-5 text-blue-500" /> : <CreditCard className="w-5 h-5 text-zinc-600" />}
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{dict[lang].channel}</p>
                <p className="text-[11px] font-bold text-white uppercase">{user.withdrawMethod || 'NOT SET'} {user.withdrawNumber ? `(${user.withdrawNumber})` : ''}</p>
              </div>
            </div>
            {!user.withdrawNumber && (
              <div className="bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-500/20">
                <span className="text-[8px] font-black text-rose-500 uppercase tracking-widest">Setup Required</span>
              </div>
            )}
          </div>
        </div>

        <button 
          onClick={handleWithdraw} 
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 py-5 rounded-[1.5rem] text-[11px] font-black text-white uppercase tracking-[0.3em] shadow-[0_20px_40px_rgba(37,99,235,0.2)] active:scale-95 transition-all border border-white/10 mt-6"
        >
          {dict[lang].btn}
        </button>
      </div>
    </div>
  );
};

export default Withdraw;
