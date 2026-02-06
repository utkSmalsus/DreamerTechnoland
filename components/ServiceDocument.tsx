
import React from 'react';
import { DOCUMENT_CONTENT, TECH_STACK } from '../constants';

interface ServiceDocumentProps {
  isOpen: boolean;
  onClose: () => void;
}

const ServiceDocument: React.FC<ServiceDocumentProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Document Container */}
      <div className="relative w-full max-w-5xl h-full bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        
        {/* Header */}
        <div className="p-6 md:px-12 md:py-8 border-b border-slate-800 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-2xl font-bold">Service Capability Statement</h2>
            <p className="text-slate-500 text-sm">Document ID: DT-SA-2024-{DOCUMENT_CONTENT.version}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 space-y-12 pb-24">
          
          {/* Executive Summary */}
          <section>
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">I. Executive Summary</h3>
            <p className="text-slate-300 text-lg leading-relaxed font-light italic">
              "{DOCUMENT_CONTENT.executiveSummary}"
            </p>
          </section>

          {/* Philosophy & Approach */}
          <section>
            <h3 className="text-purple-500 font-bold uppercase tracking-widest text-sm mb-6">II. Operational Philosophy</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {DOCUMENT_CONTENT.philosophy.map((item, idx) => (
                <div key={idx} className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800/50">
                  <h4 className="font-bold text-white mb-3">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tech Matrix */}
          <section>
            <h3 className="text-pink-500 font-bold uppercase tracking-widest text-sm mb-6">III. Technical Specialization Matrix</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {TECH_STACK.map((tech, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-slate-300 text-sm">
                  <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Security & Compliance */}
          <section>
            <h3 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-6">IV. IP & Data Security Protocol</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              {DOCUMENT_CONTENT.securityProtocols.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-slate-400 text-sm">
                  <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Branding Footer */}
          <section className="pt-12 border-t border-slate-800 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-sm">D</div>
              <span className="text-lg font-bold">Dreamer<span className="text-blue-500">Technoland</span></span>
            </div>
            <p className="text-slate-500 text-xs">Proprietary & Confidential. Last Updated: {DOCUMENT_CONTENT.lastUpdated}</p>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/50 shrink-0 flex justify-end space-x-4">
          <button 
            onClick={() => window.print()}
            className="px-6 py-2 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors text-sm font-medium"
          >
            Export to PDF
          </button>
          <button 
            onClick={onClose}
            className="bg-blue-600 px-8 py-2 rounded-xl font-bold hover:bg-blue-500 transition-colors text-sm"
          >
            Done Reading
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceDocument;
