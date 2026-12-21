export interface Client {
  id: string;
  name: string;
  phone: string;
  nationalId: string;
  address: string;
  email?: string;
  notes?: string;
  createdAt: string;
}

export interface CaseSession {
  id: string;
  caseId: string;
  date: string;
  time: string;
  court: string;
  circuit: string;
  decision: string;
  notes: string;
  status: 'upcoming' | 'completed' | 'postponed';
}

export interface CaseExpense {
  id: string;
  caseId: string;
  title: string;
  amount: number;
  date: string;
  category: 'رسوم محكمة' | 'أتعاب خبراء' | 'إعلانات محضرين' | 'انتقالات' | 'أخرى';
}

export interface CasePayment {
  id: string;
  caseId: string;
  amount: number;
  date: string;
  receiptNumber: string;
  notes: string;
}

export interface LegalCase {
  id: string;
  caseNumber: string; // e.g. "1245 / 2026"
  court: string; // e.g. "محكمة استئناف القاهرة"
  circuit: string; // e.g. "الدائرة 11 مدني"
  clientId: string;
  clientName: string;
  opponentName: string;
  caseType: 'مدني' | 'جنائي' | 'تجاري' | 'أحوال شخصية' | 'إداري' | 'عمالي' | 'دستوري';
  status: 'جارية' | 'منتهية' | 'معلقة' | 'استئناف';
  filingDate: string;
  subject: string; // موضوع الدعوى
  totalFees: number;
  assignedLawyer: string;
  notes?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  dueDate: string;
  priority: 'عالية' | 'متوسطة' | 'منخفضة';
  completed: boolean;
  assignedTo: string;
  caseNumber?: string;
}

export interface LegalTemplate {
  id: string;
  title: string;
  category: string;
  content: string;
}
