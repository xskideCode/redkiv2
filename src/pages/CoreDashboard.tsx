import { useState, useEffect } from "react";
import {
  Search,
  Bell,
  LayoutDashboard,
  ShieldCheck,
  Smartphone,
  Users,
  Settings,
  MoreVertical,
  Filter,
  Calendar,
  Clock,
  CheckCircle2,
  AlertOctagon,
  Store,
  ChevronLeft,
  ChevronRight,
  Info,
  ExternalLink,
  MessageSquare,
  CheckCircle,
  FileText,
  BarChart2,
  HeadphonesIcon
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const activityData = [
  { name: "Mon", verified: 40, flagged: 24 },
  { name: "Tue", verified: 30, flagged: 13 },
  { name: "Wed", verified: 55, flagged: 48 },
  { name: "Thu", verified: 45, flagged: 28 },
  { name: "Fri", verified: 160, flagged: 55 },
  { name: "Sat", verified: 100, flagged: 80 },
  { name: "Sun", verified: 50, flagged: 40 },
];

const scoreData = [
  { name: "80 - 100", value: 42, color: "#00D68F" },
  { name: "60 - 79", value: 36, color: "#F59E0B" },
  { name: "40 - 59", value: 14, color: "#EF4444" },
  { name: "0 - 39", value: 8, color: "#991B1B" },
];

const queueData = [
  { id: "RK-2025-051824-001", customer: "Brian Otieno", device: "iPhone 13 Pro", storage: "128GB, Sierra Blue", imei: "•••• •••• •••• 4521", score: 84, status: "Pending Review", time: "18 May, 10:24", statusType: "pending" },
  { id: "RK-2025-051824-002", customer: "Aisha Njeri", device: "Samsung Galaxy S22", storage: "256GB, Phantom Black", imei: "•••• •••• •••• 3187", score: 72, status: "Needs Evidence", time: "18 May, 09:11", statusType: "warning" },
  { id: "RK-2025-051824-003", customer: "Kevin Mutua", device: "Tecno Camon 30", storage: "256GB, Uyuni Salt White", imei: "•••• •••• •••• 7763", score: 46, status: "High Risk", time: "18 May, 08:47", statusType: "danger" },
  { id: "RK-2025-051824-004", customer: "Grace Wambui", device: "Infinix Zero 30", storage: "256GB, Rome Green", imei: "•••• •••• •••• 9081", score: 88, status: "Safe", time: "17 May, 18:36", statusType: "success" },
  { id: "RK-2025-051824-005", customer: "Daniel Kamau", device: "iPhone 12", storage: "64GB, Black", imei: "•••• •••• •••• 1290", score: 69, status: "Needs Evidence", time: "17 May, 17:02", statusType: "warning" },
  { id: "RK-2025-051824-006", customer: "Esther M.", device: "Samsung Galaxy A54", storage: "128GB, Awesome Violet", imei: "•••• •••• •••• 5512", score: 81, status: "Pending Review", time: "17 May, 16:41", statusType: "pending" },
];

export default function CoreDashboard() {
  // Always dark mode for this dashboard
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="flex-1 flex w-full min-h-screen bg-[#0F0F0F] text-white font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col flex-shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-[#2A2A2A] border-opacity-50">
          <div className="bg-[#FF0000] p-1.5 rounded-lg text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display font-bold text-lg leading-tight block">redki</span>
            <span className="text-[10px] text-slate-400">Trust & Verification OS</span>
          </div>
        </div>

        <nav className="flex-1 py-4 space-y-1 px-3 overflow-y-auto custom-scrollbar">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
            <LayoutDashboard className="w-4 h-4" /> Overview
          </a>
          <a href="#" className="flex items-center justify-between px-3 py-2.5 bg-[#FF0000]/10 text-white rounded-lg transition-colors text-sm font-medium border-l-2 border-[#FF0000]">
            <div className="flex items-center gap-3">
              <span className="text-[#FF0000]"><Clock className="w-4 h-4" /></span>
              <span>Verification Queue</span>
            </div>
            <span className="text-xs bg-[#2A2A2A] px-2 py-0.5 rounded text-white font-mono">42</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
            <Smartphone className="w-4 h-4" /> Cases
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
            <FileText className="w-4 h-4" /> Certificates
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
            <Store className="w-4 h-4" /> Partner Shops
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
            <BarChart2 className="w-4 h-4" /> Reports
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
            <Settings className="w-4 h-4" /> Settings
          </a>
        </nav>

        <div className="p-4 border-t border-[#2A2A2A] space-y-4">
          <div className="bg-[#151515] p-4 rounded-xl border border-[#2A2A2A]">
            <p className="text-xs font-semibold text-white mb-2">System Status</p>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-[#00D68F]"></div>
              <span className="text-xs text-slate-400">All systems operational</span>
            </div>
            <p className="text-xs text-slate-500">Uptime 99.98%</p>
          </div>
          
          <div className="flex items-center justify-between px-2 cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/notionists/svg?seed=John" alt="User" />
              </div>
              <div>
                <p className="text-sm font-medium text-white leading-tight">John Mwangi</p>
                <p className="text-xs text-slate-400">Senior Reviewer</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </div>

          <div className="flex items-start gap-3 px-2 pt-2 cursor-pointer group">
            <HeadphonesIcon className="w-5 h-5 text-slate-400 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white leading-tight">Need help?</p>
              <p className="text-xs text-slate-400 mb-1">Contact our support team</p>
              <p className="text-xs text-[#FF0000] group-hover:underline">Open Support</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto custom-scrollbar">
        
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-[#2A2A2A] bg-[#0F0F0F] sticky top-0 z-10">
          <h1 className="text-2xl font-display font-bold">Verification Dashboard</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search cases, customers, IMEI, shops..." 
                className="pl-9 pr-12 py-2 w-80 bg-[#1A1A1A] border border-[#2A2A2A] focus:border-slate-500 focus:outline-none rounded-lg text-sm text-white placeholder-slate-500"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#2A2A2A] text-slate-400 text-[10px] px-1.5 py-0.5 rounded border border-[#333333]">⌘ K</div>
            </div>
            
            <button className="flex items-center gap-2 px-3 py-2 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-sm font-medium hover:bg-[#151515] transition-colors">
              <Filter className="w-4 h-4 text-slate-400" /> Filters
            </button>
            
            <button className="flex items-center gap-2 px-3 py-2 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-sm font-medium hover:bg-[#151515] transition-colors">
              <Calendar className="w-4 h-4 text-slate-400" /> May 18 - May 24, 2025
            </button>
            
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1.5 w-2 h-2 bg-[#FF0000] rounded-full"></span>
            </button>
            
            <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden border border-[#2A2A2A]">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=John" alt="User" />
            </div>
          </div>
        </header>

        <div className="p-8 flex flex-col gap-6">
          
          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#2A2A2A] border-l-4 border-l-[#FF0000] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/10 flex items-center justify-center text-[#F59E0B]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Pending Reviews</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold font-display">42</p>
                  <p className="text-xs text-[#F59E0B]">↗ +12 <span className="text-slate-500">vs yesterday</span></p>
                </div>
              </div>
            </div>
            <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#2A2A2A] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#00D68F]/20 bg-[#00D68F]/10 flex items-center justify-center text-[#00D68F]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Approved Today</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold font-display">28</p>
                  <p className="text-xs text-[#00D68F]">↗ +18% <span className="text-slate-500">vs yesterday</span></p>
                </div>
              </div>
            </div>
            <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#2A2A2A] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#FF0000]/20 bg-[#FF0000]/10 flex items-center justify-center text-[#FF0000]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">High Risk</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold font-display">7</p>
                  <p className="text-xs text-[#FF0000]">↗ +3 <span className="text-slate-500">vs yesterday</span></p>
                </div>
              </div>
            </div>
            <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#2A2A2A] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Partner Shops</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold font-display">312</p>
                  <p className="text-xs text-[#3B82F6]">↗ +6 <span className="text-slate-500">this week</span></p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            
            {/* Left/Center - Verification Queue */}
            <div className="flex-1 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl flex flex-col">
              <div className="p-5 border-b border-[#2A2A2A] flex justify-between items-center">
                <h2 className="text-lg font-display font-bold">Verification Queue (42)</h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-slate-400 border-b border-[#2A2A2A]">
                      <th className="font-medium px-5 py-4">Case ID</th>
                      <th className="font-medium px-5 py-4">Customer</th>
                      <th className="font-medium px-5 py-4">Device</th>
                      <th className="font-medium px-5 py-4">IMEI (masked)</th>
                      <th className="font-medium px-5 py-4 text-center">Trust Score</th>
                      <th className="font-medium px-5 py-4">Status</th>
                      <th className="font-medium px-5 py-4">Submitted</th>
                      <th className="font-medium px-5 py-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queueData.map((row, i) => (
                      <tr key={i} className={`border-b border-[#2A2A2A] hover:bg-[#151515] cursor-pointer transition-colors ${i === 0 ? 'bg-[#151515] border-l-2 border-l-[#FF0000]' : ''}`}>
                        <td className="px-5 py-4 font-mono text-xs">{row.id}</td>
                        <td className="px-5 py-4 font-medium">{row.customer}</td>
                        <td className="px-5 py-4">
                          <p className="font-medium text-white">{row.device}</p>
                          <p className="text-xs text-slate-500">{row.storage}</p>
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-slate-400">{row.imei}</td>
                        <td className="px-5 py-4">
                          <div className="flex justify-center">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs
                              ${row.score >= 80 ? 'border-[#00D68F] text-[#00D68F]' : 
                                row.score >= 60 ? 'border-[#F59E0B] text-[#F59E0B]' : 
                                'border-[#FF0000] text-[#FF0000]'}`}>
                              {row.score}
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border
                            ${row.statusType === 'pending' ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20' : 
                              row.statusType === 'success' ? 'bg-[#00D68F]/10 text-[#00D68F] border-[#00D68F]/20' : 
                              row.statusType === 'warning' ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20' : 
                              'bg-[#FF0000]/10 text-[#FF0000] border-[#FF0000]/20'}`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-400 text-xs">{row.time}</td>
                        <td className="px-5 py-4">
                           <div className="flex items-center justify-center gap-2">
                             {row.statusType === 'success' ? (
                               <button className="text-xs font-medium px-3 py-1.5 border border-[#2A2A2A] rounded hover:bg-[#2A2A2A]">View</button>
                             ) : (
                               <button className="text-xs font-medium px-3 py-1.5 border border-[#FF0000]/50 text-[#FF0000] rounded hover:bg-[#FF0000]/10">Review</button>
                             )}
                             <button className="text-slate-500 hover:text-white"><MoreVertical className="w-4 h-4" /></button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="p-4 border-t border-[#2A2A2A] flex items-center justify-between text-sm text-slate-400">
                <p>Showing 1 to 6 of 42 results</p>
                <div className="flex gap-1">
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-[#2A2A2A] hover:bg-[#2A2A2A]"><ChevronLeft className="w-4 h-4" /></button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#FF0000] text-white">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#2A2A2A]">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#2A2A2A]">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-[#2A2A2A] hover:bg-[#2A2A2A]"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            </div>

            {/* Right Panel - Selected Case */}
            <div className="w-96 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl flex flex-col">
              <div className="p-5 border-b border-[#2A2A2A] flex justify-between items-center bg-[#151515] rounded-t-xl">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold">Selected Case</h2>
                  <span className="text-xs font-mono text-[#FF0000]">RK-2025-051824-001</span>
                </div>
                <a href="#" className="text-xs text-[#FF0000] font-medium flex items-center gap-1 hover:underline">View full case <ExternalLink className="w-3 h-3" /></a>
              </div>
              
              <div className="p-5 flex-1 overflow-y-auto">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-16 bg-[#151515] rounded-lg border border-[#2A2A2A] flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">iPhone 13 Pro</h3>
                      <p className="text-xs text-slate-400 mb-2">128GB, Sierra Blue</p>
                      <button className="text-[10px] text-blue-400 flex items-center gap-1 font-medium"><Info className="w-3 h-3" /> Device Details</button>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                     <span className="px-2 py-1 rounded border border-[#F59E0B]/20 text-[#F59E0B] text-[10px] font-semibold flex items-center gap-1">
                       <Clock className="w-3 h-3" /> Pending Review
                     </span>
                     <div className="text-[10px] text-slate-500 text-right">
                       <p>Submitted: 18 May 2025, 10:24</p>
                       <p>Via: MobiHub Kenya</p>
                     </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-[#151515] p-3 rounded-lg border border-[#2A2A2A]">
                    <p className="text-[10px] text-slate-500 flex items-center gap-1 mb-1"><Users className="w-3 h-3" /> Customer</p>
                    <p className="text-sm font-medium">Brian Otieno</p>
                    <p className="text-xs text-slate-400 font-mono">+254 712 345 678</p>
                  </div>
                  <div className="bg-[#151515] p-3 rounded-lg border border-[#2A2A2A]">
                    <p className="text-[10px] text-slate-500 flex items-center gap-1 mb-1"><Store className="w-3 h-3" /> Asking Price</p>
                    <p className="text-sm font-bold font-mono">KSh 82,500</p>
                  </div>
                  <div className="bg-[#151515] p-3 rounded-lg border border-[#2A2A2A]">
                    <p className="text-[10px] text-slate-500 flex items-center gap-1 mb-1"><Store className="w-3 h-3" /> Partner Shop</p>
                    <p className="text-sm font-medium">MobiHub Kenya</p>
                    <p className="text-xs text-slate-400">Nairobi, Kenya</p>
                  </div>
                  <div className="bg-[#151515] p-3 rounded-lg border border-[#2A2A2A]">
                    <p className="text-[10px] text-slate-500 flex items-center gap-1 mb-1"><Smartphone className="w-3 h-3" /> Location</p>
                    <p className="text-sm font-medium">Nairobi, Kenya</p>
                  </div>
                </div>

                <div className="bg-[#151515] border border-[#2A2A2A] rounded-xl p-4 mb-6">
                  <div className="flex items-start justify-between mb-4 border-b border-[#2A2A2A] pb-4">
                    <div>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1 mb-1"><ShieldCheck className="w-3 h-3 text-[#FF0000]" /> Redki Trust Score</p>
                      <div className="flex items-end gap-1">
                        <span className="text-4xl font-display font-bold text-[#00D68F] leading-none">84</span>
                        <span className="text-sm text-slate-500 mb-1">/100</span>
                      </div>
                      <p className="text-xs text-[#00D68F] font-medium mt-1">High trust</p>
                    </div>
                    <div className="w-24 h-12">
                       {/* Mock mini chart */}
                       <svg viewBox="0 0 100 40" className="w-full h-full stroke-[#00D68F] fill-none stroke-2">
                         <path d="M0,30 Q10,30 20,25 T40,20 T60,25 T80,10 T100,5" strokeLinecap="round" />
                       </svg>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 text-xs font-medium">
                    <li className="flex justify-between items-center">
                      <span className="text-slate-300 flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#00D68F]" /> IMEI matched</span>
                      <span className="w-4 h-4 rounded-full bg-[#00D68F]/20 flex items-center justify-center"><CheckCircle className="w-3 h-3 text-[#00D68F]" /></span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-slate-300 flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#00D68F]" /> Receipt uploaded</span>
                      <span className="w-4 h-4 rounded-full bg-[#00D68F]/20 flex items-center justify-center"><CheckCircle className="w-3 h-3 text-[#00D68F]" /></span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-slate-300 flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#00D68F]" /> Diagnostics</span>
                      <span className="text-[#00D68F]">11/12 passed</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-slate-300 flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#00D68F]" /> Seller history</span>
                      <span className="text-[#00D68F]">Clean</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-slate-300 flex items-center gap-2"><AlertOctagon className="w-4 h-4 text-[#F59E0B]" /> Warranty status</span>
                      <span className="text-[#F59E0B]">Not found</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="p-4 border-t border-[#2A2A2A] bg-[#151515] flex gap-3 rounded-b-xl">
                <button className="flex-1 bg-transparent border border-[#333333] hover:bg-[#2A2A2A] text-white font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm">
                  <MessageSquare className="w-4 h-4" /> Request Evidence
                </button>
                <button className="flex-1 bg-[#FF0000] hover:bg-red-700 text-white font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm">
                  <ShieldCheck className="w-4 h-4" /> Approve Case
                </button>
                <button className="px-3 border border-[#333333] rounded-lg hover:bg-[#2A2A2A] flex items-center justify-center text-slate-400">
                   <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Charts Row */}
          <div className="grid grid-cols-12 gap-6 pb-6">
            <div className="col-span-12 lg:col-span-8 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg text-white">Verification Volume History</h3>
                  <p className="text-xs text-slate-400">Monthly trends of verification requests</p>
                </div>
              </div>
              <div className="h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activityData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorVerified" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF0000" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#FF0000" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip cursor={{ stroke: 'rgba(255,255,255,0.1)' }} contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#2A2A2A', fontSize: '12px', color: '#fff' }} />
                    <Area type="monotone" dataKey="verified" stroke="#FF0000" strokeWidth={3} fillOpacity={1} fill="url(#colorVerified)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="font-semibold text-base text-white">Trust Score Distribution</h3>
              </div>
              <div className="flex-1 space-y-4 text-sm font-medium">
                {scoreData.map((item, i) => (
                  <div key={i} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">{item.name}</span>
                      <span className="text-slate-400">{item.value}%</span>
                    </div>
                    <div className="w-full bg-[#151515] rounded-full h-1.5 overflow-hidden border border-[#2A2A2A]">
                      <div className="h-full bg-[#FF0000] rounded-full" style={{ width: `${item.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-base text-white">Top Partner Shops</h3>
              </div>
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-1/3 truncate text-slate-300 text-sm">iStore Kenya</div>
                  <div className="w-1/2 bg-[#151515] rounded-full h-1.5 overflow-hidden border border-[#2A2A2A]">
                    <div className="h-full bg-[#FF0000] rounded-full" style={{ width: `85%` }}></div>
                  </div>
                  <div className="w-1/6 text-right text-slate-400 text-sm">8.1K</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1/3 truncate text-slate-300 text-sm">MobiHub Kenya</div>
                  <div className="w-1/2 bg-[#151515] rounded-full h-1.5 overflow-hidden border border-[#2A2A2A]">
                    <div className="h-full bg-[#FF0000] rounded-full" style={{ width: `55%` }}></div>
                  </div>
                  <div className="w-1/6 text-right text-slate-400 text-sm">3.1K</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1/3 truncate text-slate-300 text-sm">Gadgets Africa</div>
                  <div className="w-1/2 bg-[#151515] rounded-full h-1.5 overflow-hidden border border-[#2A2A2A]">
                    <div className="h-full bg-[#FF0000] rounded-full" style={{ width: `45%` }}></div>
                  </div>
                  <div className="w-1/6 text-right text-slate-400 text-sm">2.8K</div>
                </div>
              </div>
            </div>
            
            <div className="col-span-12 lg:col-span-6 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 flex flex-col items-center justify-center text-center">
              <h3 className="font-semibold text-base text-white mb-4">Evidence Match Rate</h3>
              <div className="relative w-32 h-32 mb-2">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="56" className="stroke-[#2A2A2A] fill-none" strokeWidth="8" />
                  <circle cx="64" cy="64" r="56" className="stroke-[#FF0000] fill-none" strokeWidth="8" strokeDasharray="351" strokeDashoffset="6.3" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-display font-bold text-white">98.2<span className="text-sm text-slate-400">%</span></span>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-400 mt-2">Matched Evidence</p>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
