import React from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  Calendar, 
  DollarSign, 
  FileText, 
  CheckSquare, 
  Bot, 
  Printer, 
  ShieldCheck,
  Building2
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  casesCount: number;
  clientsCount: number;
  sessionsCount: number;
  tasksCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  casesCount,
  clientsCount,
  sessionsCount,
  tasksCount,
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'الرئيسية والإحصائيات', icon: LayoutDashboard },
    { id: 'cases', label: 'إدارة القضايا', icon: Briefcase, badge: casesCount },
    { id: 'clients', label: 'الموكلون', icon: Users, badge: clientsCount },
    { id: 'sessions', label: 'الجلسات والأجندة', icon: Calendar, badge: sessionsCount },
    { id: 'financial', label: 'الحسابات والأتعاب', icon: DollarSign },
    { id: 'documents', label: 'العقود والمستندات', icon: FileText },
    { id: 'tasks', label: 'المهام والمواعيد', icon: CheckSquare, badge: tasksCount },
    { id: 'ai-assistant', label: 'المساعد القانوني الذكي', icon: Bot },
    { id: 'reports', label: 'التقارير والمطبوعات', icon: Printer },
  ];

  return (
    <aside className="w-full lg:w-72 bg-slate-900 border-l border-slate-800 p-4 flex flex-col gap-2 shrink-0">
      <div className="px-3 py-2 text-xs font-semibold text-amber-500 uppercase tracking-wider mb-1 flex items-center gap-2">
        <Building2 className="w-4 h-4" />
        قائمة النظام القانوني
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition ${
                isActive
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-slate-950 font-bold shadow-lg shadow-amber-600/20 border border-amber-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-amber-400 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-slate-950' : 'text-amber-500'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && item.badge > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-slate-950 text-amber-400' : 'bg-slate-800 text-amber-400 border border-amber-500/30'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-800">
        <div className="bg-slate-800/80 rounded-xl p-4 border border-amber-500/20 text-center">
          <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="text-xs font-bold text-amber-400 mb-1">الأستاذ عطيه الهلباوى المحامي</h4>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            محام بالنقض والإدارية العليا والدستورية العليا
          </p>
          <div className="mt-3 text-[10px] text-slate-500 font-mono">
            نسخة آمنة ومعتمدة v2.6
          </div>
        </div>
      </div>
    </aside>
  );
};
