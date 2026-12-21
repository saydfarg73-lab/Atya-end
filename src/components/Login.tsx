import React, { useState } from 'react';
import { Scale, ShieldCheck, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

interface LoginProps {
  onLogin: (user: { name: string; role: string }) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<'lawyer' | 'assistant' | 'accountant'>('lawyer');
  const [customName, setCustomName] = useState('الأستاذ عطيه الهلباوى المحامي');
  const [password, setPassword] = useState('••••••••');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let roleTitle = 'المحامي الرئيسي';
    let userName = customName;

    if (selectedRole === 'lawyer') {
      roleTitle = 'المحامي بالنقض ورئيس المكتب';
      userName = 'الأستاذ عطيه الهلباوى المحامي';
    } else if (selectedRole === 'assistant') {
      roleTitle = 'محامٍ متعاون / سكرتارية المكتب';
      userName = 'الأستاذ / أحمد المحامي';
    } else {
      roleTitle = 'المحاسب القانوني';
      userName = 'الأستاذ / إبراهيم المحاسب';
    }

    onLogin({ name: userName, role: roleTitle });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full bg-slate-900 border border-amber-500/30 rounded-2xl shadow-2xl p-8 relative z-10 backdrop-blur-xl">
        
        {/* Office Logo / Emblem */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-800 flex items-center justify-center shadow-xl shadow-amber-600/30 border-2 border-amber-300/40">
            <Scale className="w-10 h-10 text-slate-950" />
          </div>
          <h1 className="text-2xl font-bold text-amber-400 font-serif mb-2">
            الأستاذ عطيه الهلباوى المحامي
          </h1>
          <p className="text-xs text-slate-300 tracking-wider">
            نظام إدارة مكتب المحاماة والاستشارات القانونية المتكامل
          </p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              اختر صفة الدخول للنظام
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => { setSelectedRole('lawyer'); setCustomName('الأستاذ عطيه الهلباوى المحامي'); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition border ${
                  selectedRole === 'lawyer'
                    ? 'bg-amber-600 text-slate-950 border-amber-400 shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                الأستاذ عطيه
              </button>
              <button
                type="button"
                onClick={() => { setSelectedRole('assistant'); setCustomName('الأستاذ أحمد المحامي'); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition border ${
                  selectedRole === 'assistant'
                    ? 'bg-amber-600 text-slate-950 border-amber-400 shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                محامٍ متعاون
              </button>
              <button
                type="button"
                onClick={() => { setSelectedRole('accountant'); setCustomName('الأستاذ إبراهيم'); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition border ${
                  selectedRole === 'accountant'
                    ? 'bg-amber-600 text-slate-950 border-amber-400 shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                الحسابات
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              اسم المستخدم / المحامي
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-amber-500 absolute right-3 top-3.5" />
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                required
                className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl py-3 pr-10 pl-4 border border-slate-700 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              كلمة المرور الآمنة
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-amber-500 absolute right-3 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl py-3 pr-10 pl-4 border border-slate-700 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-amber-600/30 transition flex items-center justify-center gap-2 text-base border border-amber-300/50"
          >
            <span>دخول إلى النظام القانوني</span>
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-400">
            جميع الحقوق محفوظة © 2026 مكتب <span className="text-amber-400 font-bold">الأستاذ عطيه الهلباوى المحامي</span>
          </p>
        </div>

      </div>
    </div>
  );
};
