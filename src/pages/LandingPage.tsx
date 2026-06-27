import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import PhoneScene from "../components/PhoneScene";
import DotGrid from "../components/DotGrid";
import {
  ShieldCheck,
  Smartphone,
  CheckCircle,
  ArrowRight,
  Search,
  Lock,
  Eye,
  Zap,
  Store,
  FileText,
  Activity,
  UserCheck,
  Info,
  ChevronRight,
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();
  const [imei, setImei] = useState("");
  const [isDark, setIsDark] = useState(false);

  // Sync with document dark mode
  useEffect(() => {
    const checkDark = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (imei.trim()) {
      navigate("/check");
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <div className="relative flex-1 flex flex-col bg-light-bg dark:bg-dark-bg text-text-dark dark:text-white transition-colors duration-300 overflow-x-hidden">
      {/* Public Navbar (Inside landing page to match marketing site feel) */}
      <header className="absolute top-0 w-full z-50 px-6 lg:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-brand-red" />
          <span className="font-display font-bold text-2xl tracking-tight">
            redki
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600 dark:text-slate-300">
          <Link to="/check" className="hover:text-brand-red transition-colors">
            Verify a Phone
          </Link>
          <a
            href="#how-it-works"
            className="hover:text-brand-red transition-colors"
          >
            How it Works
          </a>
          <a href="#shops" className="hover:text-brand-red transition-colors">
            For Shops
          </a>
          <a href="#pricing" className="hover:text-brand-red transition-colors">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <Link
            to="/admin"
            className="text-sm font-medium hover:text-brand-red hidden sm:block"
          >
            Login
          </Link>
          <Link
            to="/request"
            className="bg-brand-red hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm"
          >
            Start Verification
          </Link>
        </div>
      </header>

      {/* Background Decorative Map/Glow */}
      <div className="absolute top-0 left-0 right-0 h-screen pointer-events-none flex items-center justify-center overflow-hidden z-0">
        <div className="absolute w-[800px] h-[800px] bg-brand-red/5 dark:bg-brand-red/10 rounded-full blur-[100px] -right-40 top-20"></div>
        <div className="absolute w-[600px] h-[600px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[100px] -left-40 bottom-0"></div>
        
        {/* Interactive Africa Dot Map */}
        <div className="absolute right-[-20%] top-1/2 -translate-y-1/2 w-[1200px] h-[1200px] opacity-[0.5] dark:opacity-[0.7]">
          <DotGrid dotSize={2} gap={5} proximity={40} shockRadius={90} shockStrength={1.5} />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 px-6 lg:px-12 max-w-[100rem] mx-auto w-full z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full relative z-10">
          {/* Hero Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-start text-left max-w-2xl"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-display font-extrabold mb-6 tracking-tight leading-[1.1]"
            >
              Verify a phone<br />before you <span className="text-brand-red">buy.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-500 dark:text-slate-400 mb-10 leading-relaxed max-w-xl"
            >
              Redki is the trust and verification operating system for
              smartphone commerce. Check IMEI, documents, diagnostics, seller
              history and risk flags—instantly.
            </motion.p>

            <motion.form
              variants={fadeInUp}
              onSubmit={handleSearch}
              className="w-full max-w-lg mb-8"
            >
              <div className="relative flex items-center bg-white dark:bg-dark-surface p-2 rounded-xl shadow-lg border border-slate-200 dark:border-dark-border">
                <Smartphone className="w-5 h-5 absolute left-4 text-slate-400" />
                <input
                  type="text"
                  value={imei}
                  onChange={(e) => setImei(e.target.value)}
                  placeholder="Enter IMEI or serial number"
                  className="w-full pl-12 pr-4 py-3 bg-transparent font-mono text-sm focus:outline-none dark:text-white"
                />
                <button
                  type="submit"
                  className="bg-brand-red hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors whitespace-nowrap"
                >
                  Start Verification
                </button>
              </div>
            </motion.form>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400"
            >
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" /> Secure & private
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4" /> Only visible to you
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" /> Results in seconds
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Visuals */}
          <div className="relative h-[600px] hidden lg:flex items-center justify-center perspective-1000">
            {/* Decorative Arcs */}
            <div className="absolute top-1/2 left-[45%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none z-0 opacity-40">
              <svg viewBox="0 0 100 100" className="w-full h-full animate-spin" style={{ animationDuration: "20s" }}>
                <circle cx="50" cy="50" r="45" fill="none" stroke="#ef4444" strokeWidth="0.2" strokeDasharray="2 4" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="1 10" />
                <path d="M50 5 A45 45 0 0 1 95 50" fill="none" stroke="#ef4444" strokeWidth="0.8" />
              </svg>
            </div>
            {/* 3D Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="relative z-10 w-full max-w-[600px] h-[600px] rounded-3xl"
            >
              <PhoneScene />
            </motion.div>

            {/* Floating Trust Card */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: 50 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                opacity: { duration: 0.8, delay: 0.5 },
                x: { duration: 0.8, delay: 0.5, type: "spring" },
                y: { duration: 0.8, delay: 0.5, type: "spring" },
              }}
              className="absolute -right-4 top-[15%] z-20 w-[280px]"
            >
              <motion.div
                className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-dark-border p-5 w-full h-full"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Redki Trust Score
                    </p>
                    <Info className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-bold text-emerald-500 tracking-tight leading-none">
                      86
                    </span>
                    <span className="text-sm font-medium text-slate-400 mb-1">
                      /100
                    </span>
                  </div>
                  <div className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-500 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1 border border-emerald-200 dark:border-emerald-500/20">
                    <CheckCircle className="w-3 h-3" /> Safe to proceed
                  </div>
                </div>

                <p className="text-[9px] text-slate-500 mb-4 pb-4 border-b border-slate-100 dark:border-dark-border">
                  Verified on 28 Apr 2026 • ID: RK-4F28-9C71
                </p>

                <ul className="space-y-3 text-[11px] font-medium mb-5">
                  <li className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-2">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-500" /> IMEI & Serial Check
                    </span>
                    <span className="text-emerald-500 flex items-center gap-1">
                      Matched <CheckCircle className="w-3 h-3" />
                    </span>
                  </li>
                  <li className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-emerald-500" /> Document Review
                    </span>
                    <span className="text-emerald-500 flex items-center gap-1">
                      Verified <CheckCircle className="w-3 h-3" />
                    </span>
                  </li>
                  <li className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-emerald-500" /> Diagnostics
                    </span>
                    <span className="text-emerald-500 flex items-center gap-1">
                      12/12 passed <CheckCircle className="w-3 h-3" />
                    </span>
                  </li>
                  <li className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-500" /> Seller History
                    </span>
                    <span className="text-emerald-500 flex items-center gap-1">
                      Clean <CheckCircle className="w-3 h-3" />
                    </span>
                  </li>
                  <li className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Warranty Status
                    </span>
                    <span className="text-emerald-500 flex items-center gap-1">
                      Active <CheckCircle className="w-3 h-3" />
                    </span>
                  </li>
                </ul>

                <button className="w-full flex items-center justify-between py-2.5 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-[#1A2438] dark:hover:bg-[#202C45] rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors">
                  View full certificate
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-slate-200 dark:border-dark-border bg-white dark:bg-dark-surface relative z-20">
        <div className="max-w-[100rem] mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-display font-bold">150K+</h4>
                <p className="text-xs text-slate-500">Devices Verified</p>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center shrink-0">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-display font-bold">1,500+</h4>
                <p className="text-xs text-slate-500">Partner Shops</p>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-display font-bold">98.6%</h4>
                <p className="text-xs text-slate-500">Evidence Match Rate</p>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center shrink-0">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-display font-bold">250K+</h4>
                <p className="text-xs text-slate-500">Happy Buyers</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section
        className="py-24 px-6 max-w-[100rem] mx-auto w-full"
        id="how-it-works"
      >
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              icon: <Smartphone />,
              title: "IMEI & Serial Check",
              desc: "Verify authenticity, blacklist status, model, origin and carrier lock.",
            },
            {
              icon: <FileText />,
              title: "Document Review",
              desc: "Receipts, IDs and proof checked by experts. No guesswork.",
            },
            {
              icon: <Activity />,
              title: "Diagnostic Analysis",
              desc: "Hardware & software tests for hidden issues. Know what you're buying.",
            },
            {
              icon: <ShieldCheck />,
              title: "Redki Certificate",
              desc: "Shareable certificate that builds buyer confidence and protects both sides.",
            },
          ].map((feat, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } },
              }}
              className="bg-white dark:bg-[#1A1A1A] border border-slate-200 dark:border-[#2A2A2A] p-6 rounded-2xl hover:border-brand-red/50 transition-colors group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-[#151515] text-brand-red flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h3 className="font-display font-bold text-lg mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                {feat.desc}
              </p>
              <span className="text-brand-red text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="w-4 h-4" />
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story Timeline */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-dark-surface border-y border-slate-200 dark:border-dark-border">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">
            How <span className="text-brand-red">Redki</span> Works
          </h2>
          <p className="text-slate-500">Simple steps. Serious protection.</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-24 right-24 h-0.5 border-t-2 border-dashed border-slate-300 dark:border-slate-700 z-0"></div>

          {[
            {
              num: "1",
              title: "Submit phone details",
              desc: "Enter IMEI or serial number to begin verification.",
            },
            {
              num: "2",
              title: "Upload evidence",
              desc: "Add documents, photos and any other proof.",
            },
            {
              num: "3",
              title: "Redki review",
              desc: "Our experts run checks and analyze the data.",
            },
            {
              num: "4",
              title: "Get certificate",
              desc: "Receive your Redki certificate. Share with confidence.",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div
                className="w-10 h-10 rounded-full bg-brand-red text-white font-bold flex items-center justify-center text-lg mb-6 shadow-[0_0_0_8px_var(--bg-color)]"
                style={
                  {
                    "--bg-color": isDark ? "#151515" : "#F8FAFC",
                  } as React.CSSProperties
                }
              >
                {step.num}
              </div>
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 max-w-5xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-brand-red rounded-3xl p-12 relative overflow-hidden text-white"
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, white 2px, transparent 2px)",
              backgroundSize: "30px 30px",
            }}
          ></div>
          <div className="relative z-10">
            <ShieldCheck className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Verify before you pay.
            </h2>
            <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto">
              Join thousands of smart buyers and trusted shops already using
              Redki.
            </p>

            <form
              onSubmit={handleSearch}
              className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4 justify-center"
            >
              <input
                type="text"
                value={imei}
                onChange={(e) => setImei(e.target.value)}
                placeholder="Enter IMEI or serial number"
                className="w-full sm:w-2/3 px-6 py-4 rounded-xl text-text-dark font-mono focus:outline-none focus:ring-4 focus:ring-red-400"
              />
              <button
                type="submit"
                className="w-full sm:w-1/3 bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-xl transition-colors"
              >
                Start Now
              </button>
            </form>
          </div>
        </motion.div>
      </section>

      {/* Footer minimal */}
      <footer className="py-8 text-center text-sm text-slate-500 border-t border-slate-200 dark:border-dark-border">
        <p>&copy; 2026 Redki OS. All rights reserved.</p>
      </footer>
    </div>
  );
}
