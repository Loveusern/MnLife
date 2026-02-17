
import React from 'react';
import { ArrowLeft, Building2, ShieldCheck, Globe, Target } from 'lucide-react';
import { Language } from '../types';

interface CompanyProps {
  onBack: () => void;
  lang: Language;
}

const Company: React.FC<CompanyProps> = ({ onBack, lang }) => {
  const dict = {
    EN: {
      title: 'MNLife',
      vision: 'Life Changing Opportunity',
      desc: 'MNLife is a world-class digital asset management platform. We guarantee high returns on your investment. Thousands of people have changed their lives by investing here. Your capital is 100% secure with daily profit withdrawals.',
      values: [
        { title: 'Secure Investment', desc: 'Your money is backed by real assets.', icon: ShieldCheck },
        { title: 'Global Trust', desc: 'Trusted by members in 25+ nations.', icon: Globe },
        { title: 'High Profit', desc: 'Guaranteed daily income for everyone.', icon: Target },
      ]
    },
    BN: {
      title: 'MNLife',
      vision: 'জীবন পরিবর্তনের সুযোগ',
      desc: 'MNLife হলো আন্তর্জাতিক মানের ডিজিটাল অ্যাসেট ম্যানেজমেন্ট প্ল্যাটফর্ম। এখানে আপনার বিনিয়োগ সুরক্ষিত এবং লাভের নিশ্চয়তা ১০০%। হাজার হাজার মানুষ তাদের ভাগ্য পরিবর্তন করেছে, আপনি কেন পিছিয়ে থাকবেন? আজই বিনিয়োগ করুন এবং নিশ্চিত আয়ের পথে যাত্রা শুরু করুন।',
      values: [
        { title: 'সুরক্ষিত বিনিয়োগ', desc: 'আপনার টাকা ১০০% নিরাপদ ও সুরক্ষিত।', icon: ShieldCheck },
        { title: 'বিশ্বস্ত প্ল্যাটফর্ম', desc: 'সারা বিশ্বে আমাদের লক্ষ লক্ষ সদস্য রয়েছে।', icon: Globe },
        { title: 'নিশ্চিত লাভ', desc: 'প্রতিদিন নিশ্চিত ইনকামের গ্যারান্টি।', icon: Target },
      ]
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300">
      <div className="flex items-center space-x-4 mb-12">
        <button onClick={onBack} className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <h2 className="text-lg font-bold uppercase">{dict[lang].title}</h2>
      </div>

      <div className="space-y-10">
        <div className="flex flex-col items-center text-center">
          <div className="glass border border-blue-500/20 w-24 h-24 rounded-[2rem] bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg mb-8">
            <Building2 className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-bold uppercase tracking-tight mb-4 leading-none">{dict[lang].vision}</h3>
          <p className="text-[11px] font-bold text-slate-500 leading-relaxed px-6 uppercase tracking-tight">{dict[lang].desc}</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {dict[lang].values.map((v, i) => (
            <div key={i} className="glass p-6 rounded-2xl border border-blue-500/10 flex items-start space-x-5 shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none"></div>
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500 border border-blue-500/20 shrink-0">
                <v.icon className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold uppercase tracking-tight mb-1 leading-none">{v.title}</h4>
                <p className="text-[10px] font-bold text-slate-600 leading-tight uppercase tracking-tighter">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-slate-900 text-center opacity-30">
          <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-700">MNLife PROTOCOL © 2024</p>
        </div>
      </div>
    </div>
  );
};

export default Company;
