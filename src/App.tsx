import React, { useState, useEffect } from 'react';
import { 
  initialClients, 
  initialCases, 
  initialSessions, 
  initialExpenses, 
  initialPayments, 
  initialTasks, 
  legalTemplates 
} from './mockData';
import { Client, LegalCase, CaseSession, CaseExpense, CasePayment, TaskItem } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Login } from './components/Login';
import { DashboardView } from './views/DashboardView';
import { CasesView } from './views/CasesView';
import { ClientsView } from './views/ClientsView';
import { SessionsView } from './views/SessionsView';
import { FinancialView } from './views/FinancialView';
import { DocumentsView } from './views/DocumentsView';
import { TasksView } from './views/TasksView';
import { AiAssistantView } from './views/AiAssistantView';
import { ReportsView } from './views/ReportsView';

export default function App() {
  // Authentication state
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string } | null>(() => {
    const saved = localStorage.getItem('helbawy_user');
    return saved ? JSON.parse(saved) : { name: 'الأستاذ عطيه الهلباوى المحامي', role: 'المحامي الرئيسي ورئيس المكتب' };
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [openAddCaseFlag, setOpenAddCaseFlag] = useState(false);

  // Main data states with localStorage persistence
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('helbawy_clients');
    return saved ? JSON.parse(saved) : initialClients;
  });

  const [cases, setCases] = useState<LegalCase[]>(() => {
    const saved = localStorage.getItem('helbawy_cases');
    return saved ? JSON.parse(saved) : initialCases;
  });

  const [sessions, setSessions] = useState<CaseSession[]>(() => {
    const saved = localStorage.getItem('helbawy_sessions');
    return saved ? JSON.parse(saved) : initialSessions;
  });

  const [expenses, setExpenses] = useState<CaseExpense[]>(() => {
    const saved = localStorage.getItem('helbawy_expenses');
    return saved ? JSON.parse(saved) : initialExpenses;
  });

  const [payments, setPayments] = useState<CasePayment[]>(() => {
    const saved = localStorage.getItem('helbawy_payments');
    return saved ? JSON.parse(saved) : initialPayments;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('helbawy_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [selectedCase, setSelectedCase] = useState<LegalCase | null>(null);

  useEffect(() => {
    localStorage.setItem('helbawy_clients', JSON.stringify(clients));
    localStorage.setItem('helbawy_cases', JSON.stringify(cases));
    localStorage.setItem('helbawy_sessions', JSON.stringify(sessions));
    localStorage.setItem('helbawy_expenses', JSON.stringify(expenses));
    localStorage.setItem('helbawy_payments', JSON.stringify(payments));
    localStorage.setItem('helbawy_tasks', JSON.stringify(tasks));
  }, [clients, cases, sessions, expenses, payments, tasks]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('helbawy_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('helbawy_user');
    }
  }, [currentUser]);

  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />;
  }

  const handleAddCase = (newCase: LegalCase) => {
    setCases([newCase, ...cases]);
  };

  const handleAddClient = (newClient: Client) => {
    setClients([newClient, ...clients]);
  };

  const handleAddSession = (newSession: CaseSession) => {
    setSessions([newSession, ...sessions]);
  };

  const handleAddPayment = (newPay: CasePayment) => {
    setPayments([newPay, ...payments]);
  };

  const handleAddExpense = (newExp: CaseExpense) => {
    setExpenses([newExp, ...expenses]);
  };

  const handleAddTask = (newTask: TaskItem) => {
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans" dir="rtl">
      
      <Navbar
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setSelectedCase(null);
          }}
          casesCount={cases.filter(c => c.status === 'جارية' || c.status === 'استئناف').length}
          clientsCount={clients.length}
          sessionsCount={sessions.filter(s => s.status === 'upcoming').length}
          tasksCount={tasks.filter(t => !t.completed).length}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              cases={cases}
              clients={clients}
              sessions={sessions}
              tasks={tasks}
              payments={payments}
              setActiveTab={setActiveTab}
              onSelectCase={(c) => {
                setSelectedCase(c);
                setActiveTab('cases');
              }}
              onOpenAddCaseModal={() => {
                setOpenAddCaseFlag(true);
                setActiveTab('cases');
              }}
            />
          )}

          {activeTab === 'cases' && (
            <CasesView
              cases={cases}
              clients={clients}
              sessions={sessions}
              payments={payments}
              expenses={expenses}
              onAddCase={handleAddCase}
              selectedCase={selectedCase}
              onSelectCase={setSelectedCase}
              autoOpenAddModal={openAddCaseFlag}
              onCloseAddModal={() => setOpenAddCaseFlag(false)}
            />
          )}

          {activeTab === 'clients' && (
            <ClientsView
              clients={clients}
              cases={cases}
              onAddClient={handleAddClient}
            />
          )}

          {activeTab === 'sessions' && (
            <SessionsView
              sessions={sessions}
              cases={cases}
              onAddSession={handleAddSession}
            />
          )}

          {activeTab === 'financial' && (
            <FinancialView
              payments={payments}
              expenses={expenses}
              cases={cases}
              onAddPayment={handleAddPayment}
              onAddExpense={handleAddExpense}
            />
          )}

          {activeTab === 'documents' && (
            <DocumentsView templates={legalTemplates} />
          )}

          {activeTab === 'tasks' && (
            <TasksView
              tasks={tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
            />
          )}

          {activeTab === 'ai-assistant' && (
            <AiAssistantView />
          )}

          {activeTab === 'reports' && (
            <ReportsView
              cases={cases}
              clients={clients}
              payments={payments}
              expenses={expenses}
            />
          )}
        </main>
      </div>

    </div>
  );
}
