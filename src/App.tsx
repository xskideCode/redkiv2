/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import RequestPage from './pages/RequestPage';
import CheckPage from './pages/CheckPage';
import AdminQueue from './pages/AdminQueue';
import AdminCaseDetail from './pages/AdminCaseDetail';
import CertificatePage from './pages/CertificatePage';
import PartnerDashboard from './pages/PartnerDashboard';
import CoreDashboard from './pages/CoreDashboard';
import { LayoutDashboard, CheckCircle, Search, ShieldCheck } from 'lucide-react';

function NavigationBar() {
  return (
    <nav className="relative z-[60] bg-dark-bg text-slate-400 p-4 border-b border-dark-border flex justify-between items-center text-sm">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-white font-display font-bold flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-brand-red" />
          Redki
        </Link>
        <div className="hidden md:flex gap-4">
          <Link to="/" className="hover:text-white">Public Landing</Link>
          <Link to="/check" className="hover:text-white">Check IMEI</Link>
          <Link to="/request" className="hover:text-white">Request Check</Link>
          <Link to="/cert/123" className="hover:text-white">Sample Cert</Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/partner" className="hover:text-white">Partner Portal</Link>
        <Link to="/admin" className="hover:text-white">Admin Queue</Link>
        <Link to="/admin/dashboard" className="hover:text-white">Core Dashboard</Link>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-light-bg text-text-dark font-sans flex flex-col">
        {/* Navigation Bar for development purposes */}
        <NavigationBar />
        
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/check" element={<CheckPage />} />
            <Route path="/request" element={<RequestPage />} />
            <Route path="/admin" element={<AdminQueue />} />
            <Route path="/admin/case/:id" element={<AdminCaseDetail />} />
            <Route path="/cert/:id" element={<CertificatePage />} />
            <Route path="/partner" element={<PartnerDashboard />} />
            <Route path="/admin/dashboard" element={<CoreDashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
