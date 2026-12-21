import React, { useState } from 'react';
import { Users, Plus, Search, Phone, MapPin, Mail, FileText, X, Shield } from 'lucide-react';
import { Client, LegalCase } from '../types';

interface ClientsViewProps {
  clients: Client[];
  cases: LegalCase[];
  onAddClient: (c: Client) => void;
}

export const ClientsView: React.FC<ClientsViewProps> = ({
  clients,
  cases,
  onAddClient,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [selectedClientForDetails, setSelectedClientForDetails] = useState<Client | null>(null);

  // Form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const filteredClients = clients.filter(c =>
    c.name.includes(searchTerm) || c.phone.includes(searchTerm) || c.nationalId.includes(searchTerm)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newClient: Client = {
      id: `client-${Date.now()}`,
      name,
      phone,
      nationalId,
      address,
      email,
      notes,
      createdAt: new Date().toISOString().split('T')[0],
    };
    onAddClient(newClient);
    setIsAdding(false);
    setName('');
    setPhone('');
    setNationalId('');
    setAddress('');
    setEmail('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-white font-serif mb-1">قاعدة بيانات الموكلين</h2>
          <p className="text-xs text-slate-400">إدارة بيانات الموكلين، الشركات، والتوكيلات بمكتب الأستاذ عطيه الهلباوى المحامي</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة موكل جديد</span>
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="بحث بالاسم، رقم الهاتف، أو الرقم القومي..."
            className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl py-2.5 pr-10 pl-4 border border-slate-700 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => {
          const clientCases = cases.filter(c => c.clientId === client.id);
          return (
            <div 
              key={client.id}
              className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 shadow-lg transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-amber-500/20 text-amber-400 rounded-full border border-amber-500/30">
                    موكل معتمد
                  </span>
                  <span className="text-xs text-slate-400">منذ: {client.createdAt}</span>
                </div>

                <h3 className="text-lg font-bold text-white font-serif mb-2">{client.name}</h3>

                <div className="space-y-2 text-xs text-slate-300 mb-4">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{client.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="truncate">{client.address}</span>
                  </div>
                  {client.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                      <span className="truncate">{client.email}</span>
                    </div>
                  )}
                </div>

                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs mb-4">
                  <span className="text-slate-400 block mb-1">الرقم القومي / السجل التجاري:</span>
                  <span className="font-mono text-amber-300 font-bold">{client.nationalId}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  القضايا المرتبطة: <strong className="text-white">{clientCases.length}</strong>
                </span>
                <button
                  onClick={() => setSelectedClientForDetails(client)}
                  className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500 hover:text-slate-950 text-amber-400 text-xs font-bold rounded-lg transition border border-amber-500/30"
                >
                  عرض الملف
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Client Details Modal */}
      {selectedClientForDetails && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedClientForDetails(null)}
              className="absolute left-4 top-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-amber-400 font-serif mb-4">ملف الموكل: {selectedClientForDetails.name}</h3>

            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4 bg-slate-800 p-4 rounded-xl border border-slate-700">
                <div>
                  <span className="text-xs text-slate-400 block">رقم الهاتف</span>
                  <span className="font-bold text-white">{selectedClientForDetails.phone}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">الرقم القومي</span>
                  <span className="font-mono font-bold text-amber-400">{selectedClientForDetails.nationalId}</span>
                </div>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <span className="text-xs text-slate-400 block">العنوان</span>
                <span className="text-white">{selectedClientForDetails.address}</span>
              </div>

              {selectedClientForDetails.notes && (
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                  <span className="text-xs text-slate-400 block">ملاحظات</span>
                  <span className="text-slate-200">{selectedClientForDetails.notes}</span>
                </div>
              )}

              <div>
                <h4 className="text-sm font-bold text-amber-400 mb-2">القضايا المسجلة للموكل</h4>
                <div className="space-y-2">
                  {cases.filter(c => c.clientId === selectedClientForDetails.id).map(c => (
                    <div key={c.id} className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-amber-400">قضية رقم: {c.caseNumber}</span>
                        <p className="text-slate-300 mt-0.5">{c.court} - {c.circuit}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-slate-700 text-white">{c.status}</span>
                    </div>
                  ))}
                  {cases.filter(c => c.clientId === selectedClientForDetails.id).length === 0 && (
                    <p className="text-slate-400 text-xs text-center py-3">لا توجد قضايا مسجلة لهذا الموكل حالياً</p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedClientForDetails(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-sm font-medium"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Client Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsAdding(false)}
              className="absolute left-4 top-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-amber-400 font-serif mb-4">إضافة موكل جديد لمكتب الأستاذ عطيه الهلباوى المحامي</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">اسم الموكل / الشركة ثلاثي أو رسمي</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">رقم الهاتف المحمول</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">الرقم القومي / السجل التجاري</label>
                  <input
                    type="text"
                    required
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">العنوان بالتفصيل</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">البريد الإلكتروني (اختياري)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">ملاحظات إضافية</label>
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
                  حفظ الموكل
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
