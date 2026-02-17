
import React, { useState } from 'react';
import { X, Phone, Lock, UserPlus, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface AuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSubmit: (phone: string, password: string, mode: 'LOGIN' | 'REGISTER', inviteCode?: string) => void;
  lang: Language;
}

const AuthDialog: React.FC<AuthDialogProps> = ({ isOpen, onClose, onAuthSubmit, lang }) => {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  if (!isOpen) return null;

  const dict = {
    EN: {
      login: 'LOGIN',
      register: 'REGISTER',
      phone: 'Phone Number',
      password: 'Password',
      invite: 'Invite Code',
      remember: 'Remember Me',
      forget: 'Forget Password?',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      submit: 'CONTINUE',
      required: 'Referral code is required'
    },
    BN: {
      login: 'লগিন',
      register: 'রেজিস্ট্রেশন',
      phone: 'মোবাইল নাম্বার',
      password: 'পাসওয়ার্ড',
      invite: 'ইনভাইট কোড',
      remember: 'মনে রাখুন',
      forget: 'পাসওয়ার্ড ভুলে গেছেন?',
      noAccount: 'অ্যাকাউন্ট নেই?',
      hasAccount: 'অ্যাকাউন্ট আছে?',
      submit: 'এগিয়ে যান',
      required: 'রেফার কোড অবশ্যই দিতে হবে'
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'REGISTER' && !inviteCode.trim()) {
      alert(dict[lang].required);
      return;
    }
    onAuthSubmit(phone, password, mode, inviteCode);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4 backdrop-blur-xl bg-black/70 transition-all duration-300">
      <div className="w-full max-w-sm glass border border-blue-500/20 rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        
        <div className="relative p-8 pb-4 text-center">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-500 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl border border-white/10">
            {mode === 'LOGIN' ? <ShieldCheck className="w-8 h-8 text-white" /> : <UserPlus className="w-8 h-8 text-white" />}
          </div>
          
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase leading-none">
            {mode === 'LOGIN' ? dict[lang].login : dict[lang].register}
          </h2>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">MNLife SECURE LOGIN</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-4 space-y-4">
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <input 
                type="tel" 
                placeholder={dict[lang].phone}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-11 pr-4 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700"
                required
              />
            </div>

            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors">
                <Lock className="w-4 h-4" />
              </div>
              <input 
                type="password" 
                placeholder={dict[lang].password}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-11 pr-4 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700"
                required
              />
            </div>

            {mode === 'REGISTER' && (
              <div className="relative group animate-in slide-in-from-top-2 duration-300">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors">
                  <UserPlus className="w-4 h-4" />
                </div>
                <input 
                  type="text" 
                  placeholder={dict[lang].invite}
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-11 pr-4 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700"
                  required
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between px-1">
            <label className="flex items-center space-x-2 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="hidden"
              />
              <div className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${rememberMe ? 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/20' : 'border-slate-800 bg-transparent'}`}>
                {rememberMe && <X className="w-3 h-3 text-white stroke-[4px]" />}
              </div>
              <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-400 transition-colors uppercase">{dict[lang].remember}</span>
            </label>
            
            <button type="button" className="text-[10px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-tight transition-colors">
              {dict[lang].forget}
            </button>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 py-4 rounded-xl text-[11px] font-bold text-white uppercase tracking-widest shadow-xl active:scale-95 transition-all mt-4 border border-white/10"
          >
            {dict[lang].submit}
          </button>

          <div className="text-center mt-6">
            <button 
              type="button"
              onClick={() => setMode(mode === 'LOGIN' ? 'REGISTER' : 'LOGIN')}
              className="text-[10px] font-bold text-slate-600 uppercase tracking-widest hover:text-slate-400 transition-colors"
            >
              {mode === 'LOGIN' ? dict[lang].noAccount : dict[lang].hasAccount}{' '}
              <span className="text-blue-500 ml-1 underline decoration-blue-500/30 underline-offset-4">
                {mode === 'LOGIN' ? dict[lang].register : dict[lang].login}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthDialog;
