import React, { useState } from 'react';
import { DollarSign, Plus, FileText, Printer, ArrowUpRight, ArrowDownRight, Scale, X } from 'lucide-react';
import { CasePayment, CaseExpense, LegalCase } from '../types';

interface FinancialViewProps {
  payments: CasePayment[];
  expenses: CaseExpense[];
  cases: LegalCase[];
  onAddPayment: (p: CasePayment) => void;
  onAddExpense: (e: CaseExpense) => void;
}

export const FinancialView: React.FC<FinancialViewProps> = ({
  payments,
  expenses,
  cases,
  onAddPayment,
  onAddExpense,
}) => {
  const [activeTab, setActiveTab] = useState<'payments' | 'expenses'>('payments');
  const [isAddingPayment, setIsAddingPayment] = useState(false);
  const [isAddingExpense, setIsAddingExpense] = useState(false);
  const [receiptToPrint, setReceiptToPrint] = useState<CasePayment | null>(null);

  // Payment Form
  const [payCaseId, setPayCaseId] = useState(cases[0]?.id || '');
  const [payAmount, setPayAmount] = useState<number>(10000);
  const [payDate, setPayDate] = useState(new Date().toISOString().split('T')[0]);
  const [payReceiptNum, setPayReceiptNum] = useState(`REC-2026-${Math.floor(100 + Math.random() * 900)}`);
  const [payNotes, setPayNotes] = useState('دفعة أتعاب محاماة');

  // Expense Form
  const [expCaseId, setExpCaseId] = useState(cases[0]?.id || '');
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState<number>(1000);
  const [expDate, setExpDate] = useState(new Date().toISOString().split('T')[0]);
  const [expCategory, setExpCategory] = useState<CaseExpense['category']>('رسوم محكمة');

  const totalPayments = payments.reduce((acc, p) => acc + p.amount, 0);
  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const netRevenue = totalPayments - totalExpenses;

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPay: CasePayment = {
      id: `pay-${Date.now()}`,
      caseId: payCaseId,
      amount: Number(payAmount),
      date: payDate,
      receiptNumber: payReceiptNum,
      notes: payNotes,
    };
    onAddPayment(newPay);
    setIsAddingPayment(false);
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newExp: CaseExpense = {
      id: `exp-${Date.now()}`,
      caseId: expCaseId,
      title: expTitle,
      amount: Number(expAmount),
      date: expDate,
      category: expCategory,
    };
    onAddExpense(newExp);
    setIsAddingExpense(false);
    setExpTitle('');
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-white font-serif mb-1">الحسابات والأتعاب القانونية</h2>
          <p className="text-xs text-slate-400">إدارة الأتعاب المحصلة، المصروفات القضائية، وإيصالات القبض الرسمية</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsAddingPayment(true)}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>سند قبض أتعاب</span>
          </button>
          <button
            onClick={() => setIsAddingExpense(true)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>تسجيل مصروف</span>
          </button>
        </div>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
              <ArrowDownRight className="w-6 h-6" />
            </div>
            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-semibold">
              الإيرادات
            </span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{totalPayments.toLocaleString()} ج.م</h3>
          <p className="text-xs text-slate-400">إجمالي الأتعاب والتحصيلات المالية</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/20">
              <ArrowUpRight className="w-6 h-6" />
            </div>
            <span className="text-xs text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full font-semibold">
              المصروفات
            </span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{totalExpenses.toLocaleString()} ج.م</h3>
          <p className="text-xs text-slate-400">إجمالي رسوم المحاكم والخبراء والمصروفات</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full font-semibold">
              صافي العائد
            </span>
          </div>
          <h3 className="text-3xl font-bold text-amber-400 mb-1">{netRevenue.toLocaleString()} ج.م</h3>
          <p className="text-xs text-slate-400">الصافي المالي لمكتب المحاماة</p>
        </div>
      </div>

      {/* Tabs Switch */}
      <div className="flex gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('payments')}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition ${
            activeTab === 'payments' 
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-600/20' 
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          سندات قبض الأتعاب ({payments.length})
        </button>
        <button
          onClick={() => setActiveTab('expenses')}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition ${
            activeTab === 'expenses' 
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-600/20' 
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          المصروفات والرسوم القضائية ({expenses.length})
        </button>
      </div>

      {/* Table content */}
      {activeTab === 'payments' ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-800/90 text-slate-300 text-xs border-b border-slate-700">
                  <th className="p-4">رقم الإيصال</th>
                  <th className="p-4">القضية / الموكل</th>
                  <th className="p-4">المبلغ المحصل</th>
                  <th className="p-4">التاريخ</th>
                  <th className="p-4">البيان</th>
                  <th className="p-4 text-center">إيصال رسمي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm">
                {payments.map((p) => {
                  const c = cases.find(item => item.id === p.caseId);
                  return (
                    <tr key={p.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4 font-mono font-bold text-amber-400">{p.receiptNumber}</td>
                      <td className="p-4">
                        <div className="text-white font-medium">قضية رقم: {c?.caseNumber}</div>
                        <div className="text-xs text-slate-400">{c?.clientName}</div>
                      </td>
                      <td className="p-4 font-bold text-emerald-400">{p.amount.toLocaleString()} ج.م</td>
                      <td className="p-4 text-slate-300">{p.date}</td>
                      <td className="p-4 text-slate-300">{p.notes}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => setReceiptToPrint(p)}
                          className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500 hover:text-slate-950 text-amber-400 text-xs font-bold rounded-lg transition border border-amber-500/30 flex items-center gap-1.5 mx-auto"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>طباعة الإيصال</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-800/90 text-slate-300 text-xs border-b border-slate-700">
                  <th className="p-4">بند المصروف</th>
                  <th className="p-4">التصنيف</th>
                  <th className="p-4">القضية المرتبطة</th>
                  <th className="p-4">المبلغ</th>
                  <th className="p-4">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm">
                {expenses.map((e) => {
                  const c = cases.find(item => item.id === e.caseId);
                  return (
                    <tr key={e.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4 font-medium text-white">{e.title}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-amber-300 border border-slate-700">
                          {e.category}
                        </span>
                      </td>
                      <td className="p-4 text-slate-300">قضية رقم: {c?.caseNumber}</td>
                      <td className="p-4 font-bold text-red-400">{e.amount.toLocaleString()} ج.م</td>
                      <td className="p-4 text-slate-300">{e.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Official Receipt Print Modal */}
      {receiptToPrint && (() => {
        const c = cases.find(item => item.id === receiptToPrint.caseId);
        return (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white text-slate-900 border border-slate-300 rounded-2xl max-w-lg w-full p-8 shadow-2xl relative print:shadow-none print:border-none">
              
              <div className="text-center pb-6 border-b-2 border-slate-900 mb-6">
                <div className="w-14 h-14 mx-auto mb-2 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center">
                  <Scale className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-serif">الأستاذ عطيه الهلباوى المحامي</h3>
                <p className="text-xs text-slate-600 mt-1">محام بالنقض والإدارية العليا والدستورية</p>
                <div className="mt-3 inline-block bg-slate-100 px-4 py-1 rounded-full text-xs font-bold border border-slate-300">
                  إيصال استلام أتعاب ومصاريف قانونية
                </div>
              </div>

              <div className="space-y-3 text-sm mb-8">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-600">رقم الإيصال:</span>
                  <span className="font-mono font-bold">{receiptToPrint.receiptNumber}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-600">التاريخ:</span>
                  <span className="font-bold">{receiptToPrint.date}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-600">الموكل الكريم:</span>
                  <span className="font-bold">{c?.clientName}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-600">رقم القضية:</span>
                  <span className="font-bold">{c?.caseNumber} ({c?.court})</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-600">المبلغ المستلم:</span>
                  <span className="font-bold text-lg text-emerald-700">{receiptToPrint.amount.toLocaleString()} ج.م</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-600">البيان:</span>
                  <span>{receiptToPrint.notes}</span>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-300 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold">توقيع المحاسب / الإدارة</p>
                  <div className="mt-8 h-12 w-32 border-b border-dashed border-slate-400"></div>
                </div>
                <div className="text-left">
                  <p className="font-bold">خاتم مكتب الأستاذ عطيه الهلباوى</p>
                  <div className="mt-8 h-12 w-32 border-b border-dashed border-slate-400"></div>
                </div>
              </div>

              <div className="mt-8 flex justify-end gap-3 print:hidden">
                <button
                  onClick={() => setReceiptToPrint(null)}
                  className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold"
                >
                  إغلاق
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2 rounded-xl bg-slate-900 text-amber-400 text-sm font-bold flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>طباعة الإيصال الرسمي</span>
                </button>
              </div>

            </div>
          </div>
        );
      })()}

      {/* Add Payment Modal */}
      {isAddingPayment && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button onClick={() => setIsAddingPayment(false)} className="absolute left-4 top-4 text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-amber-400 font-serif mb-4">إصدار سند قبض أتعاب جديد</h3>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">القضية المرتبطة</label>
                <select
                  value={payCaseId}
                  onChange={(e) => setPayCaseId(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                >
                  {cases.map(c => (
                    <option key={c.id} value={c.id}>قضية رقم: {c.caseNumber} - {c.clientName}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">المبلغ المحصل (ج.م)</label>
                  <input
                    type="number"
                    required
                    value={payAmount}
                    onChange={(e) => setPayAmount(Number(e.target.value))}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">رقم الإيصال</label>
                  <input
                    type="text"
                    required
                    value={payReceiptNum}
                    onChange={(e) => setPayReceiptNum(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">تاريخ التحصيل</label>
                <input
                  type="date"
                  required
                  value={payDate}
                  onChange={(e) => setPayDate(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">بيان الإيصال / ملاحظات</label>
                <input
                  type="text"
                  required
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => setIsAddingPayment(false)} className="px-5 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium">إلغاء</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm">حفظ وإصدار السند</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Expense Modal */}
      {isAddingExpense && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button onClick={() => setIsAddingExpense(false)} className="absolute left-4 top-4 text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-amber-400 font-serif mb-4">تسجيل مصروف قضائي جديد</h3>

            <form onSubmit={handleExpenseSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">القضية المرتبطة</label>
                <select
                  value={expCaseId}
                  onChange={(e) => setExpCaseId(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                >
                  {cases.map(c => (
                    <option key={c.id} value={c.id}>قضية رقم: {c.caseNumber} - {c.clientName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">بند المصروف</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: رسوم قيد دعوى، أمانة خبير..."
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">المبلغ (ج.م)</label>
                  <input
                    type="number"
                    required
                    value={expAmount}
                    onChange={(e) => setExpAmount(Number(e.target.value))}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">التصنيف</label>
                  <select
                    value={expCategory}
                    onChange={(e) => setExpCategory(e.target.value as any)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  >
                    <option value="رسوم محكمة">رسوم محكمة</option>
                    <option value="أتعاب خبراء">أتعاب خبراء</option>
                    <option value="إعلانات محضرين">إعلانات محضرين</option>
                    <option value="انتقالات">انتقالات</option>
                    <option value="أخرى">أخرى</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">التاريخ</label>
                <input
                  type="date"
                  required
                  value={expDate}
                  onChange={(e) => setExpDate(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => setIsAddingExpense(false)} className="px-5 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium">إلغاء</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm">حفظ المصروف</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
