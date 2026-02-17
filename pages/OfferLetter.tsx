
import React from 'react';
import { ArrowLeft, FileBadge, Download, CheckCircle, PenTool as Pen, Briefcase, Rocket } from 'lucide-react';
import { Language, User } from '../types';

interface OfferLetterProps {
  onBack: () => void;
  lang: Language;
  user: User;
}

const OfferLetter: React.FC<OfferLetterProps> = ({ onBack, lang, user }) => {
  const dict = {
    EN: {
      title: 'Appointment Offer',
      subtitle: 'Official Recruitment Portal',
      header: 'MNLife CAREERS',
      subject: 'Subject: Official Offer for Institutional Node Operator',
      salutation: 'Dear Candidate,',
      body1: 'We are pleased to invite you to join our elite workforce at MNLife. Your profile has been pre-selected for the position of an "Institutional Node Operator". This role involves synchronizing neural data tasks to secure our global blockchain yields.',
      body2: 'To finalize your appointment and start earning daily yields, you must activate your specialized Node (VIP Rank). Buying a node signifies your formal entry into our decentralized economic system.',
      body3: 'Benefits include: Daily task rewards, team performance bonuses, and career growth up to the rank of CEO. We look forward to your active contribution to the network.',
      signature: 'MNLife Recruitment Board',
      btn: 'JOIN THE FORCE',
      download: 'EXPORT AS PDF'
    },
    BN: {
      title: 'অফার লেটার',
      subtitle: 'অফিসিয়াল নিয়োগ পোর্টাল',
      header: 'MNLife ক্যারিয়ার',
      subject: 'বিষয়: প্রাতিষ্ঠানিক নোড অপারেটর হিসেবে নিয়োগের অফার',
      salutation: 'প্রিয় প্রার্থী,',
      body1: 'আমরা আপনাকে MNLife-এর এলিট কর্মীবাহিনীতে যোগদানের জন্য আমন্ত্রণ জানাতে পেরে আনন্দিত। আপনার প্রোফাইলটি "ইনস্টিটিউশনাল নোড অপারেটর" পদের জন্য প্রাথমিকভাবে নির্বাচিত হয়েছে। এই পদের কাজ হলো গ্লোবাল ব্লকচেইন ইল্ড নিশ্চিত করার জন্য নিউরাল ডেটা টাস্ক সিনক্রোনাইজ করা।',
      body2: 'আপনার নিয়োগ চূড়ান্ত করতে এবং দৈনিক আয় শুরু করতে, আপনাকে আপনার বিশেষ নোড (ভিআইপি র‍্যাঙ্ক) সক্রিয় করতে হবে। একটি নোড কেনা মানে আমাদের বিকেন্দ্রীভূত অর্থনৈতিক ব্যবস্থায় আপনার আনুষ্ঠানিক প্রবেশ।',
      body3: 'সুবিধাসমূহ: দৈনিক টাস্ক রিওয়ার্ড, টিম বোনাস, এবং সিইও র‍্যাঙ্ক পর্যন্ত ক্যারিয়ার বৃদ্ধির সুযোগ। আমরা নেটওয়ার্কে আপনার সক্রিয় অবদানের অপেক্ষায় রইলাম।',
      signature: 'MNLife নিয়োগ বোর্ড',
      btn: 'কাজে যোগ দিন',
      download: 'পিডিএফ ডাউনলোড'
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300 flex flex-col">
      <div className="flex items-center space-x-4 mb-8 sticky top-0 bg-black/50 backdrop-blur-xl z-20 py-2">
        <button onClick={onBack} className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase tracking-widest leading-none">{dict[lang].title}</h2>
          <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">{dict[lang].subtitle}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 space-y-6">
        <div className="glass p-8 rounded-[2rem] border border-blue-500/10 bg-slate-950/40 shadow-2xl relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
             <Briefcase className="w-64 h-64 text-blue-500 rotate-12" />
          </div>

          <div className="flex flex-col items-center mb-8 text-center relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg mb-4">
               <FileBadge className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-black tracking-[0.4em] text-white">{dict[lang].header}</h3>
            <div className="w-20 h-0.5 bg-blue-500 mt-2"></div>
          </div>

          <div className="space-y-6 relative z-10">
            <h4 className="text-[10px] font-black text-blue-400 uppercase border-l-2 border-blue-500 pl-3">
              {dict[lang].subject}
            </h4>
            
            <p className="text-[11px] font-black text-white uppercase">{dict[lang].salutation}</p>
            
            <div className="space-y-4">
              <p className="text-[11px] font-medium text-slate-400 leading-relaxed uppercase">{dict[lang].body1}</p>
              <p className="text-[11px] font-bold text-blue-100 leading-relaxed uppercase bg-blue-600/10 p-4 rounded-2xl border border-blue-500/20">{dict[lang].body2}</p>
              <p className="text-[11px] font-medium text-slate-400 leading-relaxed uppercase">{dict[lang].body3}</p>
            </div>

            <div className="mt-12 pt-8 flex flex-col items-end">
              <div className="text-right">
                <p className="text-[10px] font-black text-white">{dict[lang].signature}</p>
                <div className="mt-4 flex flex-col items-center">
                   <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl mb-2">
                     <Pen className="w-5 h-5 text-blue-500 italic" />
                   </div>
                   <p className="text-[7px] font-bold text-slate-600 uppercase tracking-widest">Official Seal Verified</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-10 flex items-center justify-center space-x-2 bg-emerald-500/5 py-2 rounded-full border border-emerald-500/10">
             <CheckCircle className="w-3 h-3 text-emerald-500" />
             <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest italic">Recruitment Status: Open</span>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 py-4.5 rounded-2xl flex items-center justify-center space-x-3 active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(37,99,235,0.3)] border border-white/10"
        >
          <Rocket className="w-4 h-4" />
          <span>{dict[lang].btn}</span>
        </button>

        <button className="w-full bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-800 py-4 rounded-2xl flex items-center justify-center space-x-3 active:scale-95 transition-all text-[10px] font-black uppercase tracking-widest text-slate-400 shadow-xl">
          <Download className="w-4 h-4" />
          <span>{dict[lang].download}</span>
        </button>
      </div>
    </div>
  );
};

export default OfferLetter;
