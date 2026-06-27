import { Search } from 'lucide-react';

export default function CheckPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-light-bg">
      <h1 className="text-3xl md:text-4xl font-display font-bold mb-4 text-text-dark">Verify a Device</h1>
      <p className="text-slate-500 max-w-md mb-8">
        Enter a smartphone's IMEI number to view its verified Redki certificate, trust score, and diagnostic history.
      </p>
      
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-4">
        <div className="text-left">
          <label className="block text-sm font-semibold text-slate-700 mb-2">IMEI Number</label>
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="e.g. 3512 45** **** 890" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-xl border border-slate-200 font-mono focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>
        <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition-colors mt-2">
          Check Phone Status
        </button>
      </div>
    </div>
  );
}
