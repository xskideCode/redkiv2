import { Search, ShieldAlert } from 'lucide-react';

export default function AdminQueue() {
  return (
    <div className="flex-1 bg-dark-bg text-white flex flex-col">
      <div className="p-6 border-b border-dark-border flex justify-between items-center bg-dark-surface">
        <h1 className="text-xl font-display font-bold">Verification Queue</h1>
        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input 
            type="text" 
            className="w-full bg-dark-bg border border-dark-border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-emerald-500" 
            placeholder="Search IMEI or Case ID"
          />
        </div>
      </div>
      
      <div className="p-6 flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 text-sm border-b border-dark-border">
              <th className="pb-3 font-medium">Case ID</th>
              <th className="pb-3 font-medium">Device Model</th>
              <th className="pb-3 font-medium">IMEI</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Time</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b border-dark-border hover:bg-dark-card transition-colors">
              <td className="py-4 font-mono text-slate-300">RK-9201</td>
              <td className="py-4">iPhone 13 Pro Max</td>
              <td className="py-4 font-mono text-slate-400">3542 88** **** 112</td>
              <td className="py-4">
                <span className="bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full text-xs font-semibold">PENDING</span>
              </td>
              <td className="py-4 text-slate-400">10 mins ago</td>
            </tr>
            <tr className="border-b border-dark-border hover:bg-dark-card transition-colors">
              <td className="py-4 font-mono text-slate-300">RK-9200</td>
              <td className="py-4">Samsung Galaxy S22</td>
              <td className="py-4 font-mono text-slate-400">3588 12** **** 904</td>
              <td className="py-4">
                <span className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full text-xs font-semibold">VERIFIED</span>
              </td>
              <td className="py-4 text-slate-400">1 hour ago</td>
            </tr>
            <tr className="border-b border-dark-border hover:bg-dark-card transition-colors">
              <td className="py-4 font-mono text-slate-300">RK-9199</td>
              <td className="py-4">Google Pixel 7</td>
              <td className="py-4 font-mono text-slate-400">3511 99** **** 445</td>
              <td className="py-4">
                <span className="bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-max">
                  <ShieldAlert className="w-3 h-3" /> FLAGGED
                </span>
              </td>
              <td className="py-4 text-slate-400">3 hours ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
