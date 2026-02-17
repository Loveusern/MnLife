
import React from 'react';
import { ArrowLeft, ShieldCheck, Download, Share2, Award, Calendar, Fingerprint } from 'lucide-react';
import { Language, User } from '../types';

interface CertificateProps {
  onBack: () => void;
  lang: Language;
  user: User;
}

const Certificate: React.FC<CertificateProps> = ({ onBack, lang, user }) => {
  const dict = {
    EN: {
      title: 'Institutional Certificate',
      header: 'MNLife PROTOCOL',
      subtitle: 'MEMBERSHIP CREDENTIAL',
      certified: 'THIS IS TO CERTIFY THAT',
      member: 'IS A VERIFIED MEMBER HOLDING THE RANK OF',
      authority: 'ISSUING AUTHORITY',
      footer: 'VALID WORLDWIDE THROUGH MNLife NODES',
      download: 'DOWNLOAD PDF',
      share: 'SHARE INVITE'
    },
    BN: {
      title: 'প্রাতিষ্ঠানিক সার্টিফিকেট',
      header: 'MNLife প্রোটোকল',
      subtitle: 'মেম্বারশিপ ভেরিফিকেশন',
      certified: 'এই মর্মে প্রত্যায়ন করা যাচ্ছে যে',
      member: 'একজন নিবন্ধিত মেম্বার এবং বর্তমান র‍্যাঙ্ক',
      authority: 'ইস্যুকারী কর্তৃপক্ষ',
      footer: 'MNLife নোড দ্বারা বিশ্বব্যাপী বৈধ',
      download: 'ডাউনলোড করুন',
      share: 'শেয়ার করুন'
    }
  };

  const serialNo = `MN-${user.uid}-${user.vipLevel.substring(0,3)}-${user.vipActivationDate.substring(0,4)}`;

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300 flex flex-col">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="p-2.5 glass border border-blue-500/10 rounded-xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <h2 className="text-sm font-bold uppercase tracking-widest">{dict[lang].title}</h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Certificate Card */}
        <div className="w-full relative aspect-[3/4] bg-slate-950 rounded-[2.5rem] border-[12px] border-double border-blue-500/20 p-8 flex flex-col items-center text-center shadow-2xl overflow-hidden glass">
          {/* Background Patterns */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div className="absolute inset-0 flex items-center justify-center scale-150">
              <ShieldCheck className="w-full h-full text-blue-500" />
            </div>
          </div>
          
          <div className="relative z-10 w-full h-full flex flex-col items-center border border-blue-500/10 p-6 rounded-[1.5rem]">
            <div className="mb-6 flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30 mb-4 shadow-inner">
                <Award className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xs font-black tracking-[0.3em] text-blue-500">{dict[lang].header}</h3>
              <p className="text-[7px] font-black tracking-[0.5em] text-slate-500 mt-1">{dict[lang].subtitle}</p>
            </div>

            <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest mb-6">{dict[lang].certified}</p>
            
            <h2 className="text-3xl font-black tracking-tighter text-white uppercase mb-2 drop-shadow-lg">{user.name}</h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-6"></div>

            <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest mb-4">{dict[lang].member}</p>
            
            <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 px-8 py-3 rounded-2xl mb-10 shadow-lg">
              <span className="text-xl font-black tracking-widest text-blue-400 uppercase">{user.vipLevel}</span>
            </div>

            <div className="grid grid-cols-2 gap-8 w-full mt-auto">
              <div className="text-left space-y-1">
                <div className="flex items-center space-x-2 text-slate-500">
                  <Calendar className="w-3 h-3" />
                  <span className="text-[7px] font-black uppercase tracking-tighter">Issue Date</span>
                </div>
                <p className="text-[10px] font-bold">{new Date(user.vipActivationDate).toLocaleDateString()}</p>
              </div>
              <div className="text-right space-y-1">
                <div className="flex items-center justify-end space-x-2 text-slate-500">
                  <Fingerprint className="w-3 h-3" />
                  <span className="text-[7px] font-black uppercase tracking-tighter">Serial No</span>
                </div>
                <p className="text-[8px] font-bold opacity-70 truncate">{serialNo}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full border border-blue-500/30 flex items-center justify-center mb-2">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-blue-500" />
                </div>
              </div>
              <p className="text-[6px] font-black text-slate-700 uppercase tracking-[0.4em]">{dict[lang].authority}</p>
            </div>
            
            <p className="mt-6 text-[6px] font-bold text-blue-500/40 uppercase tracking-[0.2em]">{dict[lang].footer}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full mt-10 grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl active:scale-95 transition-all text-[10px] font-black uppercase tracking-widest text-slate-400">
            <Download className="w-4 h-4" />
            <span>{dict[lang].download}</span>
          </button>
          <button className="flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl active:scale-95 transition-all text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-blue-500/20">
            <Share2 className="w-4 h-4" />
            <span>{dict[lang].share}</span>
          </button>
        </div>
      </div>
      
      <div className="mt-10 text-center opacity-20">
        <p className="text-[8px] font-black uppercase tracking-[0.8em]">ENCRYPTED VERIFICATION v1.0</p>
      </div>
    </div>
  );
};

export default Certificate;
