import { useEffect } from "react";
import {
  Store,
  Smartphone,
  CheckCircle2,
  Clock,
  ChevronRight,
  ShieldCheck,
  LayoutDashboard,
  FileText,
  Settings,
  Bell,
  Search,
  Plus,
} from "lucide-react";

const activeCases = [
  {
    id: "RK-2025-051824-001",
    customer: "Brian Otieno",
    device: "iPhone 13 Pro",
    imei: "•••• •••• •••• 4521",
    status: "Pending Review",
    statusType: "pending",
    time: "10:24 AM",
  },
  {
    id: "RK-2025-051824-002",
    customer: "Aisha Njeri",
    device: "Samsung Galaxy S22",
    imei: "•••• •••• •••• 3187",
    status: "Needs Evidence",
    statusType: "warning",
    time: "09:11 AM",
  },
  {
    id: "RK-2025-051824-006",
    customer: "Esther M.",
    device: "Samsung Galaxy A54",
    imei: "•••• •••• •••• 5512",
    status: "Pending Review",
    statusType: "pending",
    time: "Yesterday",
  },
];

export default function PartnerDashboard() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="flex-1 flex w-full min-h-screen bg-[#0F0F0F] text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col flex-shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-[#2A2A2A] border-opacity-50">
          <div className="bg-[#FF0000] p-1.5 rounded-lg text-white">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display font-bold text-lg leading-tight block">
              Partner Hub
            </span>
            <span className="text-[10px] text-slate-400">by redki</span>
          </div>
        </div>

        <nav className="flex-1 py-4 space-y-1 px-3 overflow-y-auto custom-scrollbar">
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 bg-[#FF0000]/10 text-white rounded-lg transition-colors text-sm font-medium border-l-2 border-[#FF0000]"
          >
            <span className="text-[#FF0000]">
              <LayoutDashboard className="w-4 h-4" />
            </span>
            <span>Dashboard</span>
          </a>
          <a
            href="#"
            className="flex items-center justify-between px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium"
          >
            <div className="flex items-center gap-3">
              <Smartphone className="w-4 h-4" />
              <span>Active Cases</span>
            </div>
            <span className="text-xs bg-[#2A2A2A] px-2 py-0.5 rounded text-white font-mono">
              3
            </span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium"
          >
            <FileText className="w-4 h-4" /> Certificates
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium"
          >
            <Settings className="w-4 h-4" /> Settings
          </a>
        </nav>

        <div className="p-4 border-t border-[#2A2A2A]">
          <div className="flex items-center justify-between px-2 cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-slate-700 overflow-hidden flex items-center justify-center border border-[#2A2A2A]">
                <Store className="w-4 h-4 text-slate-300" />
              </div>
              <div>
                <p className="text-sm font-medium text-white leading-tight">
                  MobiHub Kenya
                </p>
                <p className="text-xs text-slate-400 font-mono">PRT-7721</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto custom-scrollbar">
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-[#2A2A2A] bg-[#0F0F0F] sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-display font-bold">MobiHub Kenya</h1>
            <p className="text-sm text-slate-400">
              Nairobi, Kenya • Account Active
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search customers, IMEI..."
                className="pl-9 pr-4 py-2 w-64 bg-[#1A1A1A] border border-[#2A2A2A] focus:border-slate-500 focus:outline-none rounded-lg text-sm text-white placeholder-slate-500"
              />
            </div>

            <button className="relative p-2 text-slate-400 hover:text-white transition-colors border border-[#2A2A2A] bg-[#1A1A1A] rounded-lg">
              <Bell className="w-4 h-4" />
            </button>

            <button className="bg-[#FF0000] hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" /> New Verification
            </button>
          </div>
        </header>

        <div className="p-8 flex flex-col gap-6 max-w-6xl">
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#2A2A2A] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">
                  Today's Scans
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold font-display">12</p>
                </div>
              </div>
            </div>
            <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#2A2A2A] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#00D68F]/20 bg-[#00D68F]/10 flex items-center justify-center text-[#00D68F]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">
                  Avg Trust Score
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold font-display text-[#00D68F]">
                    88
                  </p>
                  <p className="text-xs text-[#00D68F]">High Trust</p>
                </div>
              </div>
            </div>
            <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#2A2A2A] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/10 flex items-center justify-center text-[#F59E0B]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">
                  Avg Turnaround
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold font-display">
                    14
                    <span className="text-lg text-slate-500 font-sans">m</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Active Cases */}
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl flex flex-col">
            <div className="p-5 border-b border-[#2A2A2A] flex justify-between items-center">
              <h2 className="text-lg font-display font-bold flex items-center gap-2">
                Active Cases
                <span className="bg-[#2A2A2A] text-xs px-2 py-0.5 rounded-full text-slate-300">
                  3
                </span>
              </h2>
              <a
                href="#"
                className="text-xs text-[#FF0000] font-medium hover:underline"
              >
                View all history
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-slate-400 border-b border-[#2A2A2A]">
                    <th className="font-medium px-5 py-4">Case ID</th>
                    <th className="font-medium px-5 py-4">Device</th>
                    <th className="font-medium px-5 py-4">Customer</th>
                    <th className="font-medium px-5 py-4">Status</th>
                    <th className="font-medium px-5 py-4">Submitted</th>
                    <th className="font-medium px-5 py-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {activeCases.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-[#2A2A2A] hover:bg-[#151515] cursor-pointer transition-colors"
                    >
                      <td className="px-5 py-4 font-mono text-xs text-slate-300">
                        {row.id}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-white">{row.device}</p>
                        <p className="text-[10px] text-slate-500 font-mono">
                          {row.imei}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-slate-300">
                        {row.customer}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold border inline-flex items-center gap-1
                          ${
                            row.statusType === "pending"
                              ? "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20"
                              : "bg-[#FF0000]/10 text-[#FF0000] border-[#FF0000]/20"
                          }`}
                        >
                          {row.statusType === "pending" ? (
                            <Clock className="w-3 h-3" />
                          ) : (
                            <ShieldCheck className="w-3 h-3" />
                          )}
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-400 text-xs">
                        {row.time}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <ChevronRight className="w-4 h-4 text-slate-500 ml-auto" />
                      </td>
                    </tr>
                  ))}
                  {activeCases.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-8 text-center text-slate-500"
                      >
                        No active cases right now. Start a new scan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
