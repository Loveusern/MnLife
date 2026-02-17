
import React from 'react';
import { ArrowLeft, PlayCircle, HelpCircle, FileText, ChevronRight } from 'lucide-react';
import { Language } from '../types';

interface TutorialProps {
  onBack: () => void;
  lang: Language;
}

const Tutorial: React.FC<TutorialProps> = ({ onBack, lang }) => {
  const dict = {
    EN: {
      title: 'ACADEMY',
      subtitle: 'Master The HNYLF Protocol',
      guides: [
        { title: 'How to complete tasks?', duration: '2:15', type: 'VIDEO' },
        { title: 'Withdrawal guide & policy', duration: '1:45', type: 'VIDEO' },
        { title: 'Building your elite team', duration: '3:20', type: 'VIDEO' },
        { title: 'VIP ranks explained', duration: '12 min', type: 'READ' },
      ],
      support: 'LIVE SUPPORT'
    },
    BN: {
      title: 'একাডেমি',
      subtitle: 'HNYLF প্রোটোকল শিখুন',
      guides: [
        { title: 'কিভাবে টাস্ক সম্পন্ন করবেন?', duration: '২:১৫', type: 'ভিডিও' },
        { title: 'টাকা উত্তোলন করার নিয়ম', duration: '১:৪৫', type: 'ভিডিও' },
        { title: 'কিভাবে শক্তিশালী দল গড়বেন', duration: '৩:২০', type: 'ভিডিও' },
        { title: 'ভিআইপি র‍্যাঙ্ক বিস্তারিত', duration: '১২ মিনিট', type: 'পড়ুন' },
      ],
      support: 'লাইভ সাপোর্ট'
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300">
      <div className="flex items-center space-x-4 mb-10">
        <button onClick={onBack} className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <div>
          <h2 className="text-lg font-bold uppercase leading-none">{dict[lang].title}</h2>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{dict[lang].subtitle}</p>
        </div>
      </div>

      <div className="space-y-4">
        {dict[lang].guides.map((guide, i) => (
          <div key={i} className="glass p-5 rounded-2xl border border-blue-500/10 flex items-center justify-between active:scale-95 transition-all shadow-lg group">
            <div className="flex items-center space-x-5">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 shadow-xl group-hover:scale-110 transition-transform">
                {guide.type.includes('VIDEO') || guide.type.includes('ভিডিও') ? <PlayCircle className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold uppercase tracking-tight leading-none mb-2">{guide.title}</h4>
                <div className="flex items-center space-x-2 opacity-50">
                  <HelpCircle className="w-3 h-3 text-blue-500" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">{guide.duration} • {guide.type}</span>
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-800" />
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-[2rem] glass border border-blue-500/10 text-center shadow-2xl relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-600/5 pointer-events-none"></div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold uppercase tracking-widest mb-2 leading-none">Need Direct Help?</h3>
          <p className="text-[10px] font-bold text-slate-500 mb-6 uppercase tracking-tight">Contact our success coaches available 24/7.</p>
          <a 
            href="https://wa.me/8801234567890" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-xl active:scale-95 transition-all"
          >
            {dict[lang].support}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
