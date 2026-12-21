import React from 'react';
import { Briefcase, Users, Calendar, DollarSign, Clock, AlertCircle, CheckCircle2, TrendingUp, Scale, Plus } from 'lucide-react';
import { LegalCase, Client, CaseSession, TaskItem, CasePayment } from '../types';

interface DashboardViewProps {
  cases: LegalCase[];
  clients: Client[];
  sessions: CaseSession[];
  tasks: TaskItem[];
  payments: CasePayment[];
  setActiveTab: (tab: string) => void;
  onSelectCase: (c: LegalCase) => void;
  onOpenAddCaseModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  cases,
  clients,
  sessions,
  tasks,
  payments,
  setActiveTab,
  onSelectCase,
  onOpenAddCaseModal,
}) => {
  const activeCases = cases.filter(c => c.status === 'جارية' || c.status === 'استئناف');
  const activeCasesCount = activeCases.length;
  const totalCasesCount = cases.length;
  const activeRatio = totalCasesCount > 0 ? Math.round((activeCasesCount / totalCasesCount) * 100) : 0;

  const upcomingSessions = sessions.filter(s => s.status === 'upcoming');
  const pendingTasks = tasks.filter(t => !t.completed);

  // Financial calculations from actual DB
  const totalFees = cases.reduce((acc, c) => acc + c.totalFees, 0);
  const totalCollected = payments.reduce((acc, p) => acc + p.amount, 0);
  const remainingDues = Math.max(0, totalFees - totalCollected);

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner with Exact Identity Specifications */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/60 border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-b from-amber-400 to-amber-600"></div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-amber-500/20 text-amber-400 text-xs px-3 py-1 rounded-full font-semibold border border-amber-500/30 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" />
                مكتب المحاماة الرئيسي — القاهرة، جمهورية مصر العربية
              </span>
              <span className="text-xs text-slate-400 font-mono">نسخة آمنة ومعتمدة v2.6</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif mb-1">
              مرحباً بحضرتكم في مكتب الأستاذ عطيه الهلباوى المحامي
            </h2>
            <p className="text-slate-300 text-sm">
              إدارة شاملة ومتطورة للقضايا، الجلسات، الموكلين، والحسابات القانونية بدقة واحترافية عالية.
            </p>
            <div className="text-xs text-amber-400/90 mt-1 font-serif">
              محام بالنقض والإدارية العليا والدستورية العليا
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAddCaseModal}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-600/30 transition flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة قضية جديدة</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards (Linked to actual DB) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Active Cases */}
        <div 
          onClick={() => setActiveTab('cases')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 shadow-lg transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20 group-hover:scale-110 transition">
              <Briefcase className="w-6 h-6" />
            </div>
            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-semibold">
              {activeRatio}% نشطة
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{activeCasesCount} <span className="text-xs text-slate-400 font-normal">(من {totalCasesCount})</span></h3>
          <p className="text-xs text-slate-400">القضايا الجارية والنشطة حالياً</p>
        </div>

        {/* Card 2: Clients */}
        <div 
          onClick={() => setActiveTab('clients')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 shadow-lg transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full font-semibold">
              قاعدة الموكلين
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{clients.length}</h3>
          <p className="text-xs text-slate-400">إجمالي الأفراد والشركات المسجلة</p>
        </div>

        {/* Card 3: Sessions */}
        <div 
          onClick={() => setActiveTab('sessions')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 shadow-lg transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20 group-hover:scale-110 transition">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="text-xs text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full font-semibold">
              الأجندة
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{upcomingSessions.length}</h3>
          <p className="text-xs text-slate-400">جلسات المحاكم القادمة</p>
        </div>

        {/* Card 4: Total Fees & Financials */}
        <div 
          onClick={() => setActiveTab('financial')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 shadow-lg transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full font-semibold">
              الأتعاب والتحصيل
            </span>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{totalFees.toLocaleString()} ج.م</h3>
          <div className="text-[11px] text-slate-400 flex justify-between pt-1">
            <span>متحصل: <strong className="text-emerald-400">{totalCollected.toLocaleString()}</strong></span>
            <span>متبقي: <strong className="text-amber-400">{remainingDues.toLocaleString()}</strong></span>
          </div>
        </div>

      </div>

      {/* Two Columns: Upcoming Sessions & Pending Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Upcoming Sessions */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">الجلسات القادمة</h3>
            </div>
            <button
              onClick={() => setActiveTab('sessions')}
              className="text-xs text-amber-400 hover:underline font-medium"
            >
              عرض الكل ({sessions.length})
            </button>
          </div>

          <div className="space-y-3">
            {upcomingSessions.slice(0, 4).map((session) => {
              const relatedCase = cases.find(c => c.id === session.caseId);
              return (
                <div 
                  key={session.id}
                  className="bg-slate-800/70 border border-slate-700/60 rounded-xl p-4 hover:border-amber-500/40 transition flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold bg-amber-500/20 text-amber-400 px-2.5 py-0.5 rounded-full">
                        {session.date} - {session.time}
                      </span>
                      <span className="text-xs text-slate-400">{session.court}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-white">
                      قضية رقم: {relatedCase?.caseNumber || 'غير محدد'} ({relatedCase?.clientName})
                    </h4>
                    <p className="text-xs text-slate-300">{session.circuit} - {session.decision}</p>
                  </div>
                  <button
                    onClick={() => relatedCase && onSelectCase(relatedCase)}
                    className="px-3 py-1.5 bg-slate-700 hover:bg-amber-600 hover:text-slate-950 text-slate-200 text-xs font-medium rounded-lg transition shrink-0"
                  >
                    التفاصيل
                  </button>
                </div>
              );
            })}
            {upcomingSessions.length === 0 && (
              <p className="text-center text-sm text-slate-400 py-6">لا توجد جلسات مسجلة قادمة</p>
            )}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">مهام المكتب العاجلة</h3>
            </div>
            <button
              onClick={() => setActiveTab('tasks')}
              className="text-xs text-amber-400 hover:underline font-medium"
            >
              عرض الكل ({tasks.length})
            </button>
          </div>

          <div className="space-y-3">
            {pendingTasks.slice(0, 4).map((task) => (
              <div 
                key={task.id}
                className="bg-slate-800/70 border border-slate-700/60 rounded-xl p-4 hover:border-amber-500/40 transition flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      task.priority === 'عالية' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      أولوية {task.priority}
                    </span>
                    <span className="text-xs text-slate-400">الموعد: {task.dueDate}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white">{task.title}</h4>
                  <p className="text-[11px] text-slate-400">مسند إلى: {task.assignedTo}</p>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-amber-500/40 flex items-center justify-center text-amber-400 text-xs">
                  ✓
                </div>
              </div>
            ))}
            {pendingTasks.length === 0 && (
              <p className="text-center text-sm text-slate-400 py-6">تم انجاز جميع المهام المطلوبة</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
