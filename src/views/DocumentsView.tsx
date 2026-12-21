import React, { useState } from 'react';
import { FileText, Printer, Copy, Check, Scale } from 'lucide-react';
import { LegalTemplate } from '../types';

interface DocumentsViewProps {
  templates: LegalTemplate[];
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({ templates }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<LegalTemplate>(templates[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-white font-serif mb-1">نماذج العقود والصحائف القانونية</h2>
        <p className="text-xs text-slate-400">نماذج رسمية معتمدة ومجهزة للاستخدام بمكتب الأستاذ عطيه الهلباوى المحامي</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Templates List */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-2">
          <h3 className="text-sm font-bold text-amber-400 mb-3 px-2">النبيذ والصحائف المتوفرة</h3>
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => setSelectedTemplate(tpl)}
              className={`w-full text-right p-3.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                selectedTemplate.id === tpl.id
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-600/20'
                  : 'bg-slate-800/80 text-slate-200 hover:bg-slate-800 hover:text-amber-400 border border-slate-700/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 shrink-0" />
                <span>{tpl.title}</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded ${
                selectedTemplate.id === tpl.id ? 'bg-slate-950 text-amber-300' : 'bg-slate-700 text-slate-300'
              }`}>
                {tpl.category}
              </span>
            </button>
          ))}
        </div>

        {/* Template Preview & Editor */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div>
                <span className="text-xs text-amber-400 font-bold">{selectedTemplate.category}</span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">{selectedTemplate.title}</h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopy(selectedTemplate.content)}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition border border-slate-700 flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'تم النسخ' : 'نسخ النص'}</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl transition shadow-lg flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>طباعة المستند</span>
                </button>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 text-slate-200 text-sm whitespace-pre-wrap leading-relaxed font-serif min-h-[350px]">
              <div className="text-center pb-4 border-b border-slate-800 mb-4 text-amber-400 font-bold text-base">
                مكتب الأستاذ عطيه الهلباوى المحامي
                <div className="text-xs text-slate-400 font-sans mt-1">محام بالنقض والإدارية العليا والدستورية</div>
              </div>
              {selectedTemplate.content}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 flex justify-between items-center">
            <span>جميع النماذج معتمدة للاستخدام المهني القانوني</span>
            <span>مكتب الأستاذ عطيه الهلباوى</span>
          </div>
        </div>

      </div>

    </div>
  );
};
