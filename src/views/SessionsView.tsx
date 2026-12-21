import React, { useState } from 'react';
import { Calendar, Plus, Clock, Briefcase, MapPin, Search, X } from 'lucide-react';
import { CaseSession, LegalCase } from '../types';

interface SessionsViewProps {
  sessions: CaseSession[];
  cases: LegalCase[];
  onAddSession: (s: CaseSession) => void;
}

export const SessionsView: React.FC<SessionsViewProps> = ({
  sessions,
  cases,
  onAddSession,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Form
  const [caseId, setCaseId] = useState(cases[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('09:00 ص');
  const [court, setCourt] = useState('محكمة جنوب القاهرة الابتدائية');
  const [circuit, setCircuit] = useState('الدائرة 8 مدني');
  const [decision, setDecision] = useState('نظر الجلسة الأولى وتقديم المستندات');
  const [notes, setNotes] = useState('');

  const filteredSessions = sessions.filter(s => {
    const relatedCase = cases.find(c => c.id === s.caseId);
    return s.court.includes(searchTerm) || 
           s.decision.includes(searchTerm) || 
           (relatedCase && relatedCase.caseNumber.includes(searchTerm));
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: CaseSession = {
      id: `session-${Date.now()}`,
      caseId,
      date,
      time,
      court,
      circuit,
      decision,
      notes,
      status: 'upcoming',
    };
    onAddSession(newSession);
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-white font-serif mb-1">أجندة الجلسات والمواعيد القضائية</h2>
          <p className="text-xs text-slate-400">متابعة مواعيد الجلسات، المحاكم، والدوائر لمكتب الأستاذ عطيه الهلباوى المحامي</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة جلسة جديدة</span>
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="بحث برقم القضية، المحكمة، أو القرارات..."
            className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl py-2.5 pr-10 pl-4 border border-slate-700 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Sessions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSessions.map((session) => {
          const relatedCase = cases.find(c => c.id === session.caseId);
          return (
            <div 
              key={session.id}
              className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 shadow-lg transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/30">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{session.date} - {session.time}</span>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                    session.status === 'upcoming' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-700 text-slate-300'
                  }`}>
                    {session.status === 'upcoming' ? 'قادمة' : 'منتهية'}
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-xs text-slate-400 block mb-1">القضية المرتبطة:</span>
                  <h4 className="text-lg font-bold text-amber-400">
                    رقم القضية: {relatedCase?.caseNumber || 'غير محدد'}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">الموكل: {relatedCase?.clientName} (ضد: {relatedCase?.opponentName})</p>
                </div>

                <div className="space-y-2 bg-slate-800/80 p-4 rounded-xl border border-slate-700 text-xs mb-4">
                  <div className="flex items-center gap-2 text-slate-200">
                    <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{session.court} ({session.circuit})</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>قرار الجلسة: <strong className="text-amber-400">{session.decision}</strong></span>
                  </div>
                  {session.notes && (
                    <p className="text-slate-400 pt-2 border-t border-slate-700/60">ملاحظات: {session.notes}</p>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
                <span>المحامى: الأستاذ عطيه الهلباوى المحامي</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Session Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsAdding(false)}
              className="absolute left-4 top-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-amber-400 font-serif mb-4">إجداد جلسة جديدة</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">اختر القضية</label>
                <select
                  value={caseId}
                  onChange={(e) => setCaseId(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                >
                  {cases.map(c => (
                    <option key={c.id} value={c.id}>قضية رقم: {c.caseNumber} - {c.clientName}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">تاريخ الجلسة</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">وقت الجلسة</label>
                  <input
                    type="text"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">المحكمة</label>
                  <input
                    type="text"
                    required
                    value={court}
                    onChange={(e) => setCourt(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">الدائرة</label>
                  <input
                    type="text"
                    required
                    value={circuit}
                    onChange={(e) => setCircuit(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">قرار أو طلب الجلسة</label>
                <input
                  type="text"
                  required
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">ملاحظات ومهام الجلسة</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-sm font-medium"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-600/30"
                >
                  حفظ الجلسة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
