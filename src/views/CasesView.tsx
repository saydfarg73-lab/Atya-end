import React, { useState, useEffect } from 'react';
import { Briefcase, Plus, Search, Filter, FileText, Calendar, DollarSign, User, Shield, ArrowRight, X } from 'lucide-react';
import { LegalCase, Client, CaseSession, CasePayment, CaseExpense } from '../types';

interface CasesViewProps {
  cases: LegalCase[];
  clients: Client[];
  sessions: CaseSession[];
  payments: CasePayment[];
  expenses: CaseExpense[];
  onAddCase: (newCase: LegalCase) => void;
  selectedCase: LegalCase | null;
  onSelectCase: (c: LegalCase | null) => void;
  autoOpenAddModal?: boolean;
  onCloseAddModal?: () => void;
}

export const CasesView: React.FC<CasesViewProps> = ({
  cases,
  clients,
  sessions,
  payments,
  expenses,
  onAddCase,
  selectedCase,
  onSelectCase,
  autoOpenAddModal = false,
  onCloseAddModal,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('الكل');
  const [filterType, setFilterType] = useState<string>('الكل');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isAdding, setIsAdding] = useState<boolean>(autoOpenAddModal);

  useEffect(() => {
    if (autoOpenAddModal) {
      setIsAdding(true);
    }
  }, [autoOpenAddModal]);

  // Form state
  const [caseNumber, setCaseNumber] = useState('');
  const [court, setCourt] = useState('محكمة جنوب القاهرة الابتدائية');
  const [circuit, setCircuit] = useState('');
  const [clientId, setClientId] = useState(clients[0]?.id || '');
  const [opponentName, setOpponentName] = useState('');
  const [caseType, setCaseType] = useState<LegalCase['caseType']>('مدني');
  const [caseStatus, setCaseStatus] = useState<LegalCase['status']>('جارية');
  const [filingDate, setFilingDate] = useState(new Date().toISOString().split('T')[0]);
  const [subject, setSubject] = useState('');
  const [totalFees, setTotalFees] = useState<number>(25000);
  const [notes, setNotes] = useState('');

  const filteredCases = cases.filter(c => {
    const matchesStatus = filterStatus === 'الكل' || c.status === filterStatus;
    const matchesType = filterType === 'الكل' || c.caseType === filterType;
    const matchesSearch = c.caseNumber.includes(searchTerm) || 
                          c.clientName.includes(searchTerm) || 
                          c.opponentName.includes(searchTerm) ||
                          c.court.includes(searchTerm);
    return matchesStatus && matchesType && matchesSearch;
  });

  const handleSubmitNewCase = (e: React.FormEvent) => {
    e.preventDefault();
    const client = clients.find(cl => cl.id === clientId);
    const newCase: LegalCase = {
      id: `case-${Date.now()}`,
      caseNumber,
      court,
      circuit,
      clientId,
      clientName: client?.name || 'موكل غير محدد',
      opponentName,
      caseType,
      status: caseStatus,
      filingDate,
      subject,
      totalFees: Number(totalFees),
      assignedLawyer: 'الأستاذ عطيه الهلباوى المحامي',
      notes,
    };
    onAddCase(newCase);
    setIsAdding(false);
    if (onCloseAddModal) onCloseAddModal();
    // Reset
    setCaseNumber('');
    setCircuit('');
    setOpponentName('');
    setSubject('');
    setNotes('');
  };

  const handleCloseModal = () => {
    setIsAdding(false);
    if (onCloseAddModal) onCloseAddModal();
  };

  if (selectedCase) {
    const caseSessions = sessions.filter(s => s.caseId === selectedCase.id);
    const casePayments = payments.filter(p => p.caseId === selectedCase.id);
    const caseExpenses = expenses.filter(e => e.caseId === selectedCase.id);
    const totalPaid = casePayments.reduce((acc, p) => acc + p.amount, 0);
    const totalExp = caseExpenses.reduce((acc, e) => acc + e.amount, 0);

    return (
      <div className="space-y-6">
        <button
          onClick={() => onSelectCase(null)}
          className="flex items-center gap-2 text-amber-400 hover:underline text-sm font-semibold"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          العودة لقائمة القضايا
        </button>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-full text-xs font-bold">
                  {selectedCase.caseType}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  selectedCase.status === 'جارية' ? 'bg-emerald-500/20 text-emerald-400' :
                  selectedCase.status === 'استئناف' ? 'bg-purple-500/20 text-purple-400' : 'bg-slate-700 text-slate-300'
                }`}>
                  {selectedCase.status}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white font-serif mb-1">
                قضية رقم: {selectedCase.caseNumber}
              </h2>
              <p className="text-slate-300 text-sm">{selectedCase.court} - {selectedCase.circuit}</p>
            </div>

            <div className="text-left bg-slate-800 p-4 rounded-xl border border-slate-700">
              <span className="text-xs text-slate-400 block mb-1">المحامي المسؤول</span>
              <span className="text-sm font-bold text-amber-400">{selectedCase.assignedLawyer}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700">
              <span className="text-xs text-slate-400 block mb-1">الموكل</span>
              <p className="text-base font-bold text-white">{selectedCase.clientName}</p>
            </div>
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700">
              <span className="text-xs text-slate-400 block mb-1">الخصم</span>
              <p className="text-base font-bold text-white">{selectedCase.opponentName}</p>
            </div>
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700">
              <span className="text-xs text-slate-400 block mb-1">تاريخ القيد</span>
              <p className="text-base font-bold text-white">{selectedCase.filingDate}</p>
            </div>
          </div>

          <div className="mt-6 bg-slate-800/40 p-4 rounded-xl border border-slate-700">
            <h4 className="text-xs font-semibold text-amber-400 mb-2">موضوع الدعوى والطلبات</h4>
            <p className="text-sm text-slate-200 leading-relaxed">{selectedCase.subject}</p>
          </div>

          {selectedCase.notes && (
            <div className="mt-4 bg-slate-800/40 p-4 rounded-xl border border-slate-700">
              <h4 className="text-xs font-semibold text-amber-400 mb-2">ملاحظات قانونية</h4>
              <p className="text-sm text-slate-300">{selectedCase.notes}</p>
            </div>
          )}

          {/* Financial summary for case */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
              <span className="text-xs text-slate-400 block">إجمالي الأتعاب المتفق عليها</span>
              <span className="text-lg font-bold text-amber-400">{selectedCase.totalFees.toLocaleString()} ج.م</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
              <span className="text-xs text-slate-400 block">المبالغ المحصلة</span>
              <span className="text-lg font-bold text-emerald-400">{totalPaid.toLocaleString()} ج.م</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
              <span className="text-xs text-slate-400 block">المصروفات القضائية</span>
              <span className="text-lg font-bold text-blue-400">{totalExp.toLocaleString()} ج.م</span>
            </div>
          </div>

          {/* Case Sessions Timeline */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-white font-serif mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              جلسات القضية ({caseSessions.length})
            </h3>
            <div className="space-y-3">
              {caseSessions.map(s => (
                <div key={s.id} className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-amber-400 font-bold">{s.date} - {s.time}</span>
                    <h5 className="text-sm font-semibold text-white mt-1">{s.court} ({s.circuit})</h5>
                    <p className="text-xs text-slate-300 mt-1">القرار: {s.decision}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                    s.status === 'upcoming' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700 text-slate-300'
                  }`}>
                    {s.status === 'upcoming' ? 'جلسة قادمة' : 'منتهية'}
                  </span>
                </div>
              ))}
              {caseSessions.length === 0 && (
                <p className="text-sm text-slate-400 text-center py-4">لا توجد جلسات مسجلة لهذه القضية</p>
              )}
            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-white font-serif mb-1">إدارة القضايا والنزاعات القانونية</h2>
          <p className="text-xs text-slate-400">قائمة بجميع القضايا المتداولة والمنتهية والملفات التابعة لمكتب الأستاذ عطيه الهلباوى المحامي</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة قضية جديدة</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="بحث برقم القضية، الموكل، الخصم، أو المحكمة..."
            className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl py-2.5 pr-10 pl-4 border border-slate-700 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
          >
            <option value="الكل">كل الحالات</option>
            <option value="جارية">جارية</option>
            <option value="استئناف">استئناف</option>
            <option value="منتهية">منتهية</option>
            <option value="معلقة">معلقة</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
          >
            <option value="الكل">كل أنواع القضايا</option>
            <option value="مدني">مدني</option>
            <option value="جنائي">جنائي</option>
            <option value="تجاري">تجاري</option>
            <option value="أحوال شخصية">أحوال شخصية</option>
            <option value="إداري">إداري</option>
            <option value="عمالي">عمالي</option>
          </select>
        </div>
      </div>

      {/* Cases Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-800/90 text-slate-300 text-xs border-b border-slate-700">
                <th className="p-4">رقم القضية</th>
                <th className="p-4">المحكمة والدائرة</th>
                <th className="p-4">الموكل / الخصم</th>
                <th className="p-4">نوع القضية</th>
                <th className="p-4">الحالة</th>
                <th className="p-4">إجمالي الأتعاب</th>
                <th className="p-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {filteredCases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-4 font-bold text-amber-400">{c.caseNumber}</td>
                  <td className="p-4">
                    <div className="text-white font-medium">{c.court}</div>
                    <div className="text-xs text-slate-400">{c.circuit}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-white">{c.clientName}</div>
                    <div className="text-xs text-slate-400">ضد: {c.opponentName}</div>
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-amber-300 border border-slate-700">
                      {c.caseType}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      c.status === 'جارية' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                      c.status === 'استئناف' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-slate-200">{c.totalFees.toLocaleString()} ج.م</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => onSelectCase(c)}
                      className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500 hover:text-slate-950 text-amber-400 text-xs font-bold rounded-lg transition border border-amber-500/30"
                    >
                      الملف الكامل
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCases.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400 text-sm">
                    لا توجد قضايا مطابقة للبحث أو الفلتر المختار
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Case Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={handleCloseModal}
              className="absolute left-4 top-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-amber-400 font-serif mb-4">إضافة قضية جديدة لمكتب الأستاذ عطيه الهلباوى المحامي</h3>

            <form onSubmit={handleSubmitNewCase} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">رقم القضية والسنة</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: 4120 / 2026"
                    value={caseNumber}
                    onChange={(e) => setCaseNumber(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">الموكل</label>
                  <select
                    value={clientId}
                    onChange={(e) => setClientId(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  >
                    {clients.map(cl => (
                      <option key={cl.id} value={cl.id}>{cl.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">المحكمة المختصة</label>
                  <input
                    type="text"
                    required
                    value={court}
                    onChange={(e) => setCourt(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">الدائرة القضائية</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: الدائرة 12 مدني"
                    value={circuit}
                    onChange={(e) => setCircuit(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">اسم الخصم</label>
                  <input
                    type="text"
                    required
                    value={opponentName}
                    onChange={(e) => setOpponentName(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">نوع القضية</label>
                  <select
                    value={caseType}
                    onChange={(e) => setCaseType(e.target.value as any)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  >
                    <option value="مدني">مدني</option>
                    <option value="جنائي">جنائي</option>
                    <option value="تجاري">تجاري</option>
                    <option value="أحوال شخصية">أحوال شخصية</option>
                    <option value="إداري">إداري</option>
                    <option value="عمالي">عمالي</option>
                    <option value="دستوري">دستوري</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">حالة القضية</label>
                  <select
                    value={caseStatus}
                    onChange={(e) => setCaseStatus(e.target.value as any)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  >
                    <option value="جارية">جارية</option>
                    <option value="استئناف">استئناف</option>
                    <option value="منتهية">منتهية</option>
                    <option value="معلقة">معلقة</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">تاريخ القيد</label>
                  <input
                    type="date"
                    required
                    value={filingDate}
                    onChange={(e) => setFilingDate(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">إجمالي الأتعاب (ج.م)</label>
                  <input
                    type="number"
                    required
                    value={totalFees}
                    onChange={(e) => setTotalFees(Number(e.target.value))}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">موضوع الدعوى والطلبات</label>
                <textarea
                  rows={3}
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  placeholder="اكتب موضوع الدعوى بالتفصيل..."
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">ملاحظات قانونية إضافية</label>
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
                  onClick={handleCloseModal}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-sm font-medium"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-600/30"
                >
                  حفظ القضية
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
