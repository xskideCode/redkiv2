export default function AdminCaseDetail() {
  return (
    <div className="flex-1 bg-dark-bg text-white p-6 flex gap-6">
      <div className="flex-1 flex flex-col gap-6">
        <div className="bg-dark-surface border border-dark-border rounded-xl p-6">
          <h2 className="text-lg font-display font-bold mb-4">Device Details</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-400 mb-1">Model</p>
              <p className="font-medium">iPhone 13 Pro Max</p>
            </div>
            <div>
              <p className="text-slate-400 mb-1">IMEI</p>
              <p className="font-mono text-slate-300">3542 88** **** 112</p>
            </div>
            <div>
              <p className="text-slate-400 mb-1">Storage</p>
              <p className="font-medium">256GB</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-surface border border-dark-border rounded-xl p-6">
          <h2 className="text-lg font-display font-bold mb-4">Diagnostic Checklist</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between border-b border-dark-border pb-2">
              <span className="text-slate-300 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div> IMEI Clean
              </span>
              <span className="text-emerald-500">Passed</span>
            </li>
            <li className="flex justify-between border-b border-dark-border pb-2">
              <span className="text-slate-300 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Battery Health
              </span>
              <span className="text-slate-400">89%</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="w-80 flex flex-col gap-4 sticky top-6 self-start">
        <div className="bg-dark-surface border border-dark-border rounded-xl p-6 flex flex-col items-center text-center">
          <h3 className="text-slate-400 text-sm font-medium mb-4">Trust Score</h3>
          {/* Trust Score Ring Placeholder */}
          <div className="w-32 h-32 rounded-full border-4 border-dark-border relative flex items-center justify-center mb-4">
            <div className="absolute inset-0 border-4 border-t-emerald-500 border-r-emerald-500 border-b-emerald-500 border-l-transparent rounded-full rotate-45"></div>
            <span className="text-4xl font-display font-bold text-emerald-500">92</span>
          </div>
          <span className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full text-xs font-semibold mb-6">READY TO CERTIFY</span>
          
          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded-lg transition-colors mb-2">
            Issue Certificate
          </button>
          <button className="w-full bg-transparent border border-red-500/50 hover:bg-red-500/10 text-red-500 font-medium py-2 rounded-lg transition-colors">
            Flag for Review
          </button>
        </div>
      </div>
    </div>
  );
}
