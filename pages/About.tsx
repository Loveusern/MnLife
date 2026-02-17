
import React from 'react';
import { ArrowLeft, Sparkles, ShieldCheck, Heart, Zap, Award, Headset } from 'lucide-react';
import { Language } from '../types';

interface AboutProps {
  onBack: () => void;
  lang: Language;
}

const About: React.FC<AboutProps> = ({ onBack, lang }) => {
  const dict = {
    EN: {
      title: 'CUSTOMER SERVICE',
      subtitle: '24/7 Support & Assistance',
      desc: 'Our dedicated support team is here to assist you with any questions regarding nodes, withdrawals, or team management.',
      points: [
        { title: 'Live Support', desc: 'Real-time assistance for immediate issues.', icon: Headset },
        { title: 'Technical Help', desc: 'Expert guidance on platform navigation.', icon: ShieldCheck },
        { title: 'Community', desc: 'Join our official channels for updates.', icon: Heart }
      ],
      contact: 'CONTACT NOW',
      ready: 'READY TO HELP'
    },
    BN: {
      title: 'কাস্টমার সার্ভিস',
      subtitle: '২৪/৭ সাপোর্ট ও সহায়তা',
      desc: 'আমাদের ডেডিকেটেড সাপোর্ট টিম নোড, উইথড্রয়াল বা টিম ম্যানেজমেন্ট সংক্রান্ত যেকোনো প্রশ্নে আপনাকে সাহায্য করতে প্রস্তুত।',
      points: [
        { title: 'লাইভ সাপোর্ট', desc: 'তাৎক্ষণিক সমস্যার জন্য রিয়েল-টাইম সহায়তা।', icon: Headset },
        { title: 'টেকনিক্যাল হেল্প', desc: 'প্ল্যাটফর্ম ব্যবহারের জন্য বিশেষজ্ঞ পরামর্শ।', icon: ShieldCheck },
        { title: 'কমিউনিটি', desc: 'আপডেটের জন্য আমাদের অফিসিয়াল চ্যানেলে যুক্ত হন।', icon: Heart }
      ],
      contact: 'যোগাযোগ করুন',
      ready: 'সাহায্যের জন্য প্রস্তুত'
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300">
      <div className="flex items-center space-x-4 mb-10 sticky top-0 bg-black/50 backdrop-blur-xl z-20 py-2">
        <button onClick={onBack} className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase tracking-widest leading-none">{dict[lang].title}</h2>
          <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">{dict[lang].subtitle}</p>
        </div>
      </div>

      <div className="space-y-8 pb-12">
        <div className="glass p-8 rounded-[3rem] border border-blue-500/10 relative overflow-hidden text-center bg-blue-900/5 shadow-2xl">
          <Sparkles className="w-10 h-10 text-blue-500 mx-auto mb-6 animate-pulse" />
          <p className="text-[12px] font-bold text-white leading-relaxed uppercase tracking-tight italic">
            "{dict[lang].desc}"
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {dict[lang].points.map((p, i) => (
            <div key={i} className="glass p-5 rounded-2xl border border-blue-500/10 flex items-center space-x-5 group active:scale-95 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-600/10 transition-colors">
                <p.icon className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black uppercase text-white mb-1">{p.title}</h4>
                <p className="text-[9px] font-bold text-slate-600 uppercase leading-none">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-[2.5rem] border border-emerald-500/20 bg-emerald-500/5 text-center shadow-xl">
           <Zap className="w-5 h-5 text-emerald-500 mx-auto mb-3" />
           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">{dict[lang].ready}</p>
           <a 
            href="https://wa.me/8801234567890" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-xl active:scale-95 transition-all border border-white/10"
           >
            {dict[lang].contact}
           </a>
        </div>
      </div>
    </div>
  );
};

export default About;
