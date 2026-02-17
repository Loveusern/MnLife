
import React, { useState } from 'react';
import { ArrowLeft, User, ShieldCheck, Key, Phone, Save, LogOut, CheckCircle2, Lock } from 'lucide-react';
import { Language, User as UserType } from '../types';

interface ConfigProps {
  onBack: () => void;
  lang: Language;
  user: UserType;
  updateUser: (updates: Partial<UserType>) => void;
  onNotify: (msg: string, type: 'SUCCESS' | 'ERROR' | 'INFO' | 'WARNING') => void;
  onLogout: () => void;
}

const Config: React.FC<ConfigProps> = ({ onBack, lang, user, updateUser, onNotify, onLogout }) => {
  const [name, setName] = useState(user.name);
  const [pin, setPin] = useState(user.pin || '');
  
  // Password State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Payment State
  const [withdrawMethod, setWithdrawMethod] = useState(user.withdrawMethod || 'BKASH');
  const [withdrawNumber, setWithdrawNumber] = useState(user.withdrawNumber || '');

  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar || 'Abby');

  const avatars = [
    { id: 'Abby', type: 'Girl', seed: 'Abby' },
    { id: 'Bia', type: 'Girl', seed: 'Bia' },
    { id: 'Cora', type: 'Girl', seed: 'Cora' },
    { id: 'Aiden', type: 'Boy', seed: 'Aiden' },
    { id: 'Bastian', type: 'Boy', seed: 'Bastian' },
    { id: 'Caleb', type: 'Boy', seed: 'Caleb' },
  ];

  const dict = {
    EN: {
      title: 'PROFILE SETTINGS',
      sectionProfile: 'PERSONAL IDENTITY',
      sectionPin: 'SECURITY PROTOCOL',
      sectionPayment: 'WITHDRAWAL CHANNEL',
      nameLabel: 'DISPLAY NAME',
      pinLabel: 'SET NEW PIN (4-6 Digits)',
      oldPassLabel: 'OLD PASSWORD',
      newPassLabel: 'NEW PASSWORD',
      confirmPassLabel: 'RE-TYPE NEW PASSWORD',
      paymentMethodLabel: 'PAYMENT METHOD',
      paymentNumberLabel: 'ACCOUNT NUMBER',
      paymentLocked: 'ACCOUNT LOCKED (ONE-TIME SET)',
      save: 'SAVE CHANGES',
      logout: 'TERMINATE SESSION',
      success: 'Profile Synchronized Successfully',
      passMismatch: 'New passwords do not match',
      oldPassWrong: 'Old password is incorrect',
      paymentSetOnce: 'Withdrawal info can only be set once.'
    },
    BN: {
      title: 'প্রোফাইল সেটিংস',
      sectionProfile: 'ব্যক্তিগত তথ্য',
      sectionPin: 'নিরাপত্তা প্রোটোকল',
      sectionPayment: 'টাকা উত্তোলনের মাধ্যম',
      nameLabel: 'নাম পরিবর্তন',
      pinLabel: 'নতুন পিন সেট করুন',
      oldPassLabel: 'পুরানো পাসওয়ার্ড',
      newPassLabel: 'নতুন পাসওয়ার্ড',
      confirmPassLabel: 'নতুন পাসওয়ার্ড পুনরায় লিখুন',
      paymentMethodLabel: 'পেমেন্ট মেথড',
      paymentNumberLabel: 'অ্যাকাউন্ট নাম্বার',
      paymentLocked: 'অ্যাকাউন্ট লক করা হয়েছে (একবারই পরিবর্তন সম্ভব)',
      save: 'পরিবর্তন সেভ করুন',
      logout: 'লগআউট করুন',
      success: 'প্রোফাইল সফলভাবে আপডেট হয়েছে',
      passMismatch: 'পাসওয়ার্ড দুটি মিলছে না',
      oldPassWrong: 'পুরানো পাসওয়ার্ড সঠিক নয়',
      paymentSetOnce: 'উত্তোলন তথ্য শুধুমাত্র একবার সেট করা যাবে।'
    }
  };

  const handleSave = () => {
    // Password Logic
    if (newPassword) {
      if (newPassword !== confirmPassword) {
        onNotify(dict[lang].passMismatch, 'ERROR');
        return;
      }
      // Simple demo check for old password (assuming '123456' or user.password)
      if (oldPassword !== (user.password || '123456')) {
        onNotify(dict[lang].oldPassWrong, 'ERROR');
        return;
      }
    }

    const updates: Partial<UserType> = {
      name,
      pin,
      avatar: selectedAvatar,
    };

    if (newPassword) {
      updates.password = newPassword;
    }

    // Withdrawal setup - Only allow if not already set
    if (!user.withdrawNumber && withdrawNumber) {
      updates.withdrawMethod = withdrawMethod as any;
      updates.withdrawNumber = withdrawNumber;
    } else if (user.withdrawNumber && (withdrawNumber !== user.withdrawNumber || withdrawMethod !== user.withdrawMethod)) {
       // Silently ignore or notify that it's locked
    }

    updateUser(updates);
    onNotify(dict[lang].success, 'SUCCESS');
    onBack();
  };

  const isPaymentLocked = !!user.withdrawNumber;

  return (
    <div className="min-h-screen bg-black text-white p-6 galaxy-bg animate-in slide-in-from-right duration-300 pb-20 overflow-y-auto">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="p-3 glass border border-blue-500/10 rounded-2xl active:scale-95 transition-all">
          <ArrowLeft className="w-5 h-5 text-blue-500" />
        </button>
        <h2 className="text-xl font-black uppercase tracking-tight">{dict[lang].title}</h2>
      </div>

      <div className="space-y-8">
        {/* Avatar Section */}
        <section className="space-y-4">
          <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em]">{dict[lang].sectionProfile}</p>
          <div className="glass border border-blue-500/10 p-6 rounded-[2.5rem] shadow-xl">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 rounded-full border-2 border-blue-500/30 p-1 bg-slate-900 shadow-2xl relative">
                <img 
                  src={`https://api.dicebear.com/7.x/notionists/svg?seed=${selectedAvatar}`} 
                  className="w-full h-full rounded-full object-cover" 
                  alt="Avatar" 
                />
                <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1.5 border-2 border-black">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {avatars.map((av) => (
                <button 
                  key={av.id}
                  onClick={() => setSelectedAvatar(av.id)}
                  className={`aspect-square rounded-2xl border transition-all overflow-hidden p-1 ${
                    selectedAvatar === av.id ? 'border-blue-500 bg-blue-500/10 shadow-lg' : 'border-slate-800 bg-slate-950'
                  }`}
                >
                  <img 
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${av.seed}`} 
                    className="w-full h-full object-cover" 
                    alt={av.id} 
                  />
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">{dict[lang].nameLabel}</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Password Section */}
        <section className="space-y-4">
          <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em]">{dict[lang].sectionPin}</p>
          <div className="glass border border-blue-500/10 p-6 rounded-[2.5rem] shadow-xl space-y-4">
            
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">{dict[lang].oldPassLabel}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="password" 
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="********"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">{dict[lang].newPassLabel}</label>
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">{dict[lang].confirmPassLabel}</label>
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-type Password"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="h-px bg-slate-800 my-2"></div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">{dict[lang].pinLabel}</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="password" 
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all tracking-[0.5em]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Withdrawal Settings Section (One Time Only) */}
        <section className="space-y-4">
          <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em]">{dict[lang].sectionPayment}</p>
          <div className="glass border border-blue-500/10 p-6 rounded-[2.5rem] shadow-xl space-y-4 relative overflow-hidden">
            {isPaymentLocked && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center p-6 text-center">
                 <Lock className="w-8 h-8 text-blue-500 mb-2" />
                 <p className="text-[10px] font-black uppercase text-blue-500 tracking-widest">{dict[lang].paymentLocked}</p>
                 <p className="text-[11px] font-bold mt-1 text-white">{user.withdrawMethod} • {user.withdrawNumber}</p>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">{dict[lang].paymentMethodLabel}</label>
              <select 
                disabled={isPaymentLocked}
                value={withdrawMethod}
                onChange={(e) => setWithdrawMethod(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 px-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all appearance-none text-white"
              >
                <option value="BKASH">BKASH</option>
                <option value="NAGAD">NAGAD</option>
                <option value="ROCKET">ROCKET</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">{dict[lang].paymentNumberLabel}</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="tel" 
                  disabled={isPaymentLocked}
                  value={withdrawNumber}
                  onChange={(e) => setWithdrawNumber(e.target.value)}
                  placeholder="01*********"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="space-y-4 pt-4">
          <button 
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 py-5 rounded-2xl text-[11px] font-black text-white uppercase tracking-[0.3em] shadow-xl active:scale-95 transition-all flex items-center justify-center space-x-3 border border-white/10"
          >
            <Save className="w-4 h-4" />
            <span>{dict[lang].save}</span>
          </button>

          <button 
            onClick={onLogout}
            className="w-full bg-gradient-to-r from-rose-600 to-red-600 border border-rose-500/20 py-5 rounded-2xl text-[11px] font-black text-white uppercase tracking-[0.3em] active:scale-95 transition-all flex items-center justify-center space-x-3 shadow-lg"
          >
            <LogOut className="w-4 h-4" />
            <span>{dict[lang].logout}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Config;
