import React from 'react';
import { Scale, Bell, Shield, User, LogOut, Search, Calendar, FileText } from 'lucide-react';

interface NavbarProps {
  currentUser: { name: string; role: string };
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onLogout,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="bg-slate-900 text-white shadow-lg border-b border-amber-500/30 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Office Title */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-md shadow-amber-600/30 border border-amber-300/40">
              <Scale className="w-7 h-7 text-slate-950" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-wide text-amber-400 font-serif">
                الأستاذ عطيه الهلباوى المحامي
              </h1>
              <p className="text-xs text-slate-300 tracking-wider">
                نظام إدارة مكتب المحاماة والاستشارات القانونية المتكامل
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex items-center relative w-72">
            <Search className="w-4 h-4 text-slate-400 absolute right-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="بحث في القضايا، الموكلين، الجلسات..."
              className="w-full bg-slate-800 text-sm text-slate-200 placeholder-slate-400 pr-9 pl-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
            />
          </div>

          {/* User info & Logout */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-sm font-medium text-amber-300">{currentUser.name}</span>
              <span className="text-xs text-slate-400 flex items-center gap-1 justify-end">
                <Shield className="w-3 h-3 text-amber-500" />
                {currentUser.role}
              </span>
            </div>

            <div className="h-8 w-px bg-slate-700 mx-1 hidden sm:block"></div>

            <button
              onClick={onLogout}
              title="تسجيل الخروج"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-red-950/60 hover:text-red-400 text-slate-300 border border-slate-700 hover:border-red-800/60 transition text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
