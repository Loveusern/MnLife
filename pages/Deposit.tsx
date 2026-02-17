
import React, { useState } from 'react';
import { ArrowLeft, Landmark, Wallet, CheckCircle2 } from 'lucide-react';
import { Language, User } from '../types';

interface DepositProps {
  onBack: () => void;
  lang: Language;
  user: User;
  updateUser: (updates: Partial<User>) => void;
  onNotify: (msg: string, type: any) => void;
}

const Deposit: React.FC<DepositProps> = ({ onBack, lang, user, updateUser, onNotify }) => {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'BKASH' | 'NAGAD' | 'USDT'>('BKASH');

  const handleDeposit = () => {
    const val = parseFloat(amount);
    if (isNaN(val) || val < 500) {
      onNotify(lang === 'EN' ? 'Minimum ৳ 500' : 'সর্বনিম্ন ৳ ৫০০', 'WARNING');
      return;
    }
    updateUser({ balance: user.balance + val });
    onNotify(lang === 'EN' ? `Recharge Request Logged: ৳${val}` : `রিচার্জ অনুরোধ সফল: ৳${val}`, 'SUCCESS');
    onBack();
  };

  const dict = {
    EN: { title: 'RECHARGE ASSETS', method: 'Select Channel', min: 'Min: ৳ 500 | Max: ৳ 25,000', btn: 'NEXT STEP' },
    BN: { title: 'ব্যালেন্স রিচার্জ', method: 'পেমেন্ট গেটওয়ে', min: 'সর্বনিম্ন: ৳ ৫০০ | সর্বোচ্চ: ৳ ২৫,০০০', btn: 'পরবর্তী ধাপ' }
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
        <div className="glass border border-blue-500/10 p-5 rounded-[2rem] shadow-xl">
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 ml-1">{dict[lang].method}</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'BKASH', name: 'bKash', col: 'bg-pink-600' }, 
              { id: 'NAGAD', name: 'Nagad', col: 'bg-orange-600' }, 
              { id: 'USDT', name: 'USDT', col: 'bg-blue-600' }
            ].map((m) => (
              <button 
                key={m.id} 
                onClick={() => setMethod(m.id as any)} 
                className={`relative p-4 rounded-2xl border transition-all flex flex-col items-center justify-center space-y-2 glass ${
                  method === m.id ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'border-zinc-800 bg-zinc-900/50'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg ${m.col} flex items-center justify-center shadow-lg`}>
                  <Landmark className="w-4 h-4 text-white" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-tighter">{m.name}</span>
                {method === m.id && <CheckCircle2 className="absolute -top-1 -right-1 w-4 h-4 text-blue-500 fill-black" />}
              </button>
            ))}
          </div>
        </div>

        <div className="glass border border-blue-500/10 p-8 rounded-[2.5rem] shadow-2xl bg-zinc-900/40 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent pointer-events-none"></div>
          <div className="relative">
            <span className="absolute left-0 bottom-3 text-2xl font-black text-blue-500 drop-shadow-lg">৳</span>
            <input 
              type="number" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="0.00" 
              className="w-full bg-transparent border-b border-zinc-800 pb-2 pl-7 text-4xl font-black focus:outline-none focus:border-blue-500 transition-all placeholder:text-zinc-800" 
            />
          </div>
          <p className="text-[9px] font-bold text-zinc-600 mt-5 uppercase tracking-widest text-center">{dict[lang].min}</p>
        </div>

        <button 
          onClick={handleDeposit} 
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 py-5 rounded-[1.5rem] text-[11px] font-black text-white uppercase tracking-[0.3em] shadow-[0_15px_35px_rgba(37,99,235,0.2)] active:scale-95 transition-all border border-white/10 mt-4"
        >
          {dict[lang].btn}
        </button>
      </div>
    </div>
  );
};

export default Deposit;
