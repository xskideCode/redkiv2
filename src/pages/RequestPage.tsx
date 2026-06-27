export default function RequestPage() {
  return (
    <div className="flex-1 flex flex-col p-6 max-w-md mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold">Request Verification</h1>
        <p className="text-slate-500 text-sm">Step 1 of 3: Device Details</p>
      </div>
      
      <div className="flex-1 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Brand</label>
          <input type="text" className="w-full p-3 bg-white rounded-lg border border-slate-200" placeholder="e.g. Apple" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Model</label>
          <input type="text" className="w-full p-3 bg-white rounded-lg border border-slate-200" placeholder="e.g. iPhone 13 Pro" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">IMEI</label>
          <input type="text" className="w-full p-3 bg-white rounded-lg border border-slate-200 font-mono" placeholder="3512 45** **** 890" />
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-slate-200 sticky bottom-0 bg-light-bg pb-6">
        <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg transition-colors">
          Continue to Evidence
        </button>
      </div>
    </div>
  );
}
