import React from 'react';
import { Printer, Scale, FileText, Download } from 'lucide-react';
import { LegalCase, Client, CasePayment, CaseExpense } from '../types';

interface ReportsViewProps {
  cases: LegalCase[];
  clients: Client[];
  payments: CasePayment[];
  expenses: CaseExpense[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  cases,
  clients,
  payments,
  expenses,
}) => {
  const totalFees = cases.reduce((acc, c) => acc + c.totalFees, 0);
  const totalPaid = payments.reduce((acc, p) => acc + p.amount, 0);
  const totalExp = expenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-white font-serif mb-1">التقارير والمطبوعات القانونية</h2>
          <p className="text-xs text-slate-400">تقارير شاملة ومطابقة لأعلى معايير مهنة المحاماة بمكتب الأستاذ عطيه الهلباوى المحامي</p>
        </div>
        <button
          onClick={() => window.print()}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm print:hidden"
        >
          <Printer className="w-4 h-4" />
          <span>طباعة التقرير الشامل</span>
        </button>
      </div>

      {/* Printable Report Document */}
      <div className="bg-white text-slate-900 border border-slate-300 rounded-2xl p-8 shadow-2xl print:shadow-none print:border-none space-y-6">
        
        <div className="text-center pb-6 border-b-2 border-slate-900">
          <div className="w-16 h-16 mx-auto mb-2 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center">
            <Scale className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold font-serif">مكتب الأستاذ عطيه الهلباوى المحامي</h3>
          <p className="text-sm text-slate-600 mt-1">محام بالنقض والإدارية العليا والدستورية العليا</p>
          <div className="mt-3 inline-block bg-slate-100 px-6 py-1.5 rounded-full text-xs font-bold border border-slate-300">
            التقرير العام لنشاط المكتب المالي والقضائي - 2026
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-500 block mb-1">إجمالي القضايا</span>
            <span className="text-xl font-bold text-slate-900">{cases.length}</span>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-500 block mb-1">الموكلون المسجلون</span>
            <span className="text-xl font-bold text-slate-900">{clients.length}</span>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-500 block mb-1">إجمالي التحصيلات</span>
            <span className="text-xl font-bold text-emerald-700">{totalPaid.toLocaleString()} ج.م</span>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-500 block mb-1">المصروفات القضائية</span>
            <span className="text-xl font-bold text-red-700">{totalExp.toLocaleString()} ج.م</span>
          </div>
        </div>

        <div>
          <h4 className="text-base font-bold font-serif mb-3 pb-2 border-b border-slate-300 text-slate-900">ملخص القضايا الجارية والنشطة</h4>
          <table className="w-full text-right text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300">
                <th className="p-3">رقم القضية</th>
                <th className="p-3">المحكمة</th>
                <th className="p-3">الموكل</th>
                <th className="p-3">الخصم</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الأتعاب</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {cases.map(c => (
                <tr key={c.id}>
                  <td className="p-3 font-bold">{c.caseNumber}</td>
                  <td className="p-3">{c.court}</td>
                  <td className="p-3">{c.clientName}</td>
                  <td className="p-3">{c.opponentName}</td>
                  <td className="p-3 font-bold">{c.status}</td>
                  <td className="p-3 font-bold">{c.totalFees.toLocaleString()} ج.م</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-12 border-t-2 border-slate-900 flex justify-between items-center text-xs">
          <div>
            <p className="font-bold">المحامي الرئيسي:</p>
            <p className="text-base font-serif font-bold text-slate-900 mt-1">الأستاذ عطيه الهلباوى المحامي</p>
          </div>
          <div className="text-left">
            <p className="font-bold">التوقيع والخاتم:</p>
            <div className="mt-8 h-12 w-40 border-b border-dashed border-slate-400"></div>
          </div>
        </div>

      </div>

    </div>
  );
};
