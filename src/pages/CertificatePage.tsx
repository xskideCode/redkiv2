import { ShieldCheck, Share2 } from 'lucide-react';

export default function CertificatePage() {
  return (
    <div className="flex-1 bg-slate-100 flex items-center justify-center p-4 md:p-8">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Certificate Header */}
        <div className="bg-brand-red text-white p-6 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 scale-150 transform translate-x-4 -translate-y-4">
             <ShieldCheck className="w-48 h-48" />
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-6 h-6" />
              <span className="font-display font-bold text-xl tracking-tight">Redki</span>
            </div>
            <h1 className="text-sm font-medium uppercase tracking-widest text-red-100 mb-6">Official Authenticity Certificate</h1>
            
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center border-4 border-red-400 mb-2 shadow-lg">
              <span className="text-3xl font-display font-bold text-emerald-500">92</span>
            </div>
            <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full uppercase tracking-wider">Trust Score</span>
          </div>
        </div>

        {/* Certificate Body */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="text-center pb-6 border-b border-slate-100">
            <h2 className="text-2xl font-bold font-display text-text-dark mb-1">Apple iPhone 13 Pro Max</h2>
            <p className="font-mono text-slate-500 tracking-widest">IMEI: 3542 88** **** 112</p>
          </div>

          <div className="grid grid-cols-2 gap-y-4 text-sm">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Certificate ID</p>
              <p className="font-mono font-medium text-text-dark">RK-9201-ABCD</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Issue Date</p>
              <p className="font-medium text-text-dark">26 Jun 2026</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Condition</p>
              <p className="font-medium text-emerald-500">Excellent</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Checks Passed</p>
              <p className="font-medium text-text-dark">14 / 14</p>
            </div>
          </div>
          
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between mt-6">
            <div className="text-sm text-slate-600">
              <p className="font-medium text-text-dark mb-1">Scan to verify</p>
              <p className="text-xs">Valid online at redki.io</p>
            </div>
            <div className="w-16 h-16 bg-white border border-slate-200 rounded flex items-center justify-center text-slate-300 text-xs">
              QR
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <button className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
            <Share2 className="w-4 h-4" /> Share via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
