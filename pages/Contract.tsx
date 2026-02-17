
import React from 'react';
import { ArrowLeft, FileText, Download, ShieldCheck, PenTool as Pen, Landmark } from 'lucide-react';
import { Language, User } from '../types';

interface ContractProps {
  onBack: () => void;
  lang: Language;
  user: User;
}

const Contract: React.FC<ContractProps> = ({ onBack, lang, user }) => {
  const dict = {
    EN: {
      title: 'Institutional Agreement',
      subtitle: 'Legal Framework & Protocol',
      header: 'MNLife PROTOCOL',
      clause1: 'Terms of Engagement',
      text1: 'This document establishes the binding professional relationship between the MNLife Institutional Network and the verified node holder. By maintaining a rank above INTERN, the user acknowledges participation in a decentralized rewards ecosystem governed by neural smart-contracts.',
      clause2: 'Operational Integrity',
      text2: 'The node holder agrees to perform daily synchronization tasks with 100% accuracy. Rewards are distributed based on verified task completion and network stability protocols. Any attempts at fraudulent activity will result in immediate node termination and asset forfeiture.',
      clause3: 'Financial Governance',
      text3: 'Withdrawals are processed through verified bKash, Nagad, or Rocket channels only. MNLife reserves the right to audit node activity for security purposes before finalizing institutional payouts.',
      signature: 'Digital Signature Verified',
      date: 'Date of Execution',
      download: 'EXPORT AS PDF'
    },
    BN: {
      title: 'প্রাতিষ্ঠানিক চুক্তিপত্র',
      subtitle: 'আইনি কাঠামো ও প্রোটোকল',
      header: 'MNLife প্রোটোকল',
      clause1: 'চুক্তির শর্তাবলী',
      text1: 'এই নথিটি MNLife ইনস্টিটিউশনাল নেটওয়ার্ক এবং ভেরিফাইড নোড হোল্ডারের মধ্যে পেশাদার সম্পর্ক স্থাপন করে। INTERN র‍্যাঙ্কের উপরে থাকলে ইউজার একটি বিকেন্দ্রীভূত রিওয়ার্ড ইকোসিস্টেমে অংশগ্রহণের বিষয়টি স্বীকার করে নিচ্ছেন।',
      clause2: 'অপারেশনাল ইন্টিগ্রিটি',
      text2: 'নোড হোল্ডার ১০০% নির্ভুলতার সাথে দৈনিক কাজ সম্পন্ন করতে সম্মত হচ্ছেন। রিওয়ার্ডগুলি যাচাইকৃত টাস্ক সম্পন্ন করার ভিত্তিতে বিতরণ করা হয়। কোনো ধরনের জালিয়াতির চেষ্টা করা হলে নোড বাতিল এবং অ্যাসেট বাজেয়াপ্ত করা হবে।',
      clause3: 'আর্থিক শাসন',
      text3: 'টাকা উত্তোলন শুধুমাত্র বিকাশ, নগদ বা রকেট চ্যানেলের মাধ্যমে প্রসেস করা হয়। প্রাতিষ্ঠানিক পেমেন্ট সম্পন্ন করার আগে নিরাপত্তার স্বার্থে নোড অ্যাক্টিভিটি অডিট করার অধিকার MNLife সংরক্ষণ করে।',
      signature: 'ডিজিটাল সিগনেচার ভেরিফাইড',
      date: 'চুক্তি সইয়ের তারিখ',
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
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Landmark className="w-32 h-32 text-blue-500" />
          </div>

          <div className="flex flex-col items-center mb-8 text-center">
            <FileText className="w-10 h-10 text-blue-500 mb-4" />
            <h3 className="text-sm font-black tracking-[0.4em] text-white">{dict[lang].header}</h3>
            <p className="text-[7px] font-bold text-slate-600 mt-2 uppercase tracking-[0.2em]">Institutional Contract Paper</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center">
                <ShieldCheck className="w-3 h-3 mr-2" /> {dict[lang].clause1}
              </h4>
              <p className="text-[11px] font-medium text-slate-400 leading-relaxed uppercase">{dict[lang].text1}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center">
                <ShieldCheck className="w-3 h-3 mr-2" /> {dict[lang].clause2}
              </h4>
              <p className="text-[11px] font-medium text-slate-400 leading-relaxed uppercase">{dict[lang].text2}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center">
                <ShieldCheck className="w-3 h-3 mr-2" /> {dict[lang].clause3}
              </h4>
              <p className="text-[11px] font-medium text-slate-400 leading-relaxed uppercase">{dict[lang].text3}</p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center">
            <div className="flex items-center space-x-3 mb-4">
              <div className="text-right">
                <p className="text-[10px] font-black text-white">{user.name}</p>
                <p className="text-[7px] font-bold text-slate-600 uppercase tracking-widest">Digital Signature</p>
              </div>
              <div className="w-12 h-12 bg-blue-600/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-500 italic font-black text-xl">
                <Pen className="w-5 h-5" />
              </div>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-500/20 px-4 py-1.5 rounded-full flex items-center space-x-2">
              <ShieldCheck className="w-3 h-3 text-emerald-500" />
              <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">{dict[lang].signature}</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">{dict[lang].date}</p>
              <p className="text-[10px] font-bold text-white uppercase">{new Date(user.vipActivationDate).toLocaleDateString()}</p>
            </div>
            <div className="text-center">
              <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">Rank UID</p>
              <p className="text-[10px] font-bold text-white uppercase truncate px-2">{user.uid}</p>
            </div>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 py-4 rounded-2xl flex items-center justify-center space-x-3 active:scale-95 transition-all text-[10px] font-black uppercase tracking-widest text-slate-400 shadow-xl">
          <Download className="w-4 h-4" />
          <span>{dict[lang].download}</span>
        </button>
      </div>
    </div>
  );
};

export default Contract;
