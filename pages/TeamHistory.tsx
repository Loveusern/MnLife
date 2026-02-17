
import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, Loader2 } from 'lucide-react';
import { Language, Transaction, User } from '../types';
import { getTransactions } from '../services/supabaseService';

interface TeamHistoryProps {
  onBack: () => void;
  lang: Language;
  onNotify: (msg: string, type: any) => void;
  user: User;
}

const TeamHistory: React.FC<TeamHistoryProps> = ({ onBack, lang, user }) => {
  const [history, setHistory] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user.phone) return;
      setIsLoading(true);
      const data = await getTransactions(user.phone);
      setHistory(data);
      setIsLoading(false);
    };
    fetchHistory();
  }, [user.phone]);

  const dict = {
    EN: { title: 'FINANCIAL LOGS', loadMore: 'LOAD MORE', empty: 'No records found.' },
    BN: { title: 'হিস্ট্রি', loadMore: 'আরো দেখুন', empty: 'কোন তথ্য নেই।' }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300 space-y-6">
      <div className="flex items-center space-x-4">
        <button 
          onClick={onBack} 
          className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <h2 className="text-lg font-bold uppercase">{dict[lang].title}</h2>
      </div>

      <div className="space-y-3 pb-24">
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
          </div>
        ) : history.length > 0 ? (
          <>
            {history.map((item) => (
              <div key={item.id} className="glass p-4 rounded-2xl border border-blue-500/10 flex items-center justify-between shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.type === 'WITHDRAW' ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-500'}`}>
                    {item.type === 'WITHDRAW' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownLeft className="w-5 h-5" />}
                  </div>
                  <div className="text-left">
                    <h4 className="text-[10px] font-bold uppercase tracking-tight">{item.type} RECORD</h4>
                    <p className="text-[8px] font-bold text-slate-600 uppercase mt-1">
                      {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${item.type === 'WITHDRAW' ? 'text-slate-400' : 'text-blue-500'}`}>
                    {item.type === 'WITHDRAW' ? '-' : '+'} ৳{item.amount}
                  </p>
                </div>
              </div>
            ))}
          </>
        ) : (
          <div className="py-20 opacity-30 text-center text-xs font-bold uppercase tracking-widest">
            {dict[lang].empty}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamHistory;
