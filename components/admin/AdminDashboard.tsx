"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye, EyeOff, Lock, Mail, BarChart3, Package, Users,
  TrendingUp, LogOut, Crown, Diamond, Star, ShieldCheck,
} from "lucide-react";
import { PRODUCTS } from "@/lib/data";

// ── Credentials ──────────────────────────────────
const ADMIN_EMAIL    = "admin@vistaracart.com";
const ADMIN_PASSWORD = "Vistara@2024";
const SESSION_KEY    = "vistara_admin_session";

// ── Helpers ───────────────────────────────────────
function parsePrice(p: string) {
  return parseInt(p.replace(/[₹,]/g, ""), 10) || 0;
}
const totalRevenue = PRODUCTS.reduce((s, p) => s + parsePrice(p.price), 0).toLocaleString("en-IN");
const avgPrice     = Math.round(
  PRODUCTS.reduce((s, p) => s + parsePrice(p.price), 0) / PRODUCTS.length
).toLocaleString("en-IN");

// ══════════════════════════════════════════════════
// LOGIN
// ══════════════════════════════════════════════════
function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail]   = useState("");
  const [password, setPw]   = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError]   = useState("");
  const [loading, setLoad]  = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setLoad(true);
    await new Promise(r => setTimeout(r, 700));
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      onLogin();
    } else {
      setError("Invalid admin credentials.");
    }
    setLoad(false);
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4 relative overflow-hidden">
      {/* ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[440px] bg-[#0d0d0d]/90 border border-white/10 rounded-[32px] p-10 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.8)]"
      >
        <div className="flex items-center justify-center gap-2 mb-8">
          <ShieldCheck className="w-5 h-5 text-purple-400" />
          <span className="text-[11px] tracking-[4px] text-white/40 uppercase font-bold">Admin Access</span>
        </div>
        <div className="text-center mb-2">
          <h1 className="text-4xl font-serif italic text-white font-light">Vistara</h1>
          <p className="text-white/40 text-[13px] tracking-widest uppercase mt-1">Control Panel</p>
        </div>
        <div className="flex items-center justify-center gap-3 text-white/20 my-6">
          <Diamond size={14} /><Crown size={14} /><Star size={14} />
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
          {/* Email */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-purple-400 transition-colors pointer-events-none">
              <Mail size={17} />
            </div>
            <input
              type="email" placeholder="Admin Email" value={email} required
              onChange={e => setEmail(e.target.value)}
              className="w-full h-[52px] bg-white/5 border border-white/10 rounded-[14px] text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-all text-[14px]"
              style={{ paddingLeft: "48px", paddingRight: "16px" }}
            />
          </div>

          {/* Password */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-purple-400 transition-colors pointer-events-none">
              <Lock size={17} />
            </div>
            <input
              type={showPw ? "text" : "password"} placeholder="Password" value={password} required
              onChange={e => setPw(e.target.value)}
              className="w-full h-[52px] bg-white/5 border border-white/10 rounded-[14px] text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-all text-[14px]"
              style={{ paddingLeft: "48px", paddingRight: "48px" }}
            />
            <button type="button" onClick={() => setShowPw(!showPw)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <AnimatePresence>
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-red-400 text-[13px] text-center">{error}</motion.p>
            )}
          </AnimatePresence>

          <button type="submit" disabled={loading}
            className="w-full h-[52px] bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white font-bold text-[13px] tracking-[3px] uppercase rounded-[14px] transition-all active:scale-95 mt-2">
            {loading ? "Authenticating…" : "Enter Dashboard"}
          </button>
        </form>

        <p className="text-center text-white/20 text-[12px] mt-8 tracking-widest uppercase">
          Restricted Access — Vistara Internal
        </p>
      </motion.div>
    </div>
  );
}

// ══════════════════════════════════════════════════
// SIDEBAR  (NOT fixed — just a flex column)
// ══════════════════════════════════════════════════
type Tab = "dashboard" | "products";

function Sidebar({ active, setActive, onLogout }: {
  active: Tab; setActive: (t: Tab) => void; onLogout: () => void;
}) {
  const nav: { id: Tab; icon: React.ReactNode; label: string }[] = [
    { id: "dashboard", icon: <BarChart3 size={18} />, label: "Dashboard" },
    { id: "products",  icon: <Package   size={18} />, label: "Products"  },
  ];

  return (
    <aside style={{ width: 240, flexShrink: 0, display: "flex", flexDirection: "column", borderRight: "1px solid rgba(255,255,255,0.05)", backgroundColor: "#080808", overflow: "hidden" }}>
      {/* Brand */}
      <div style={{ padding: "32px 28px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <h2 style={{ fontSize: 22, fontFamily: "var(--font-cormorant, serif)", fontStyle: "italic", color: "#ffffff", fontWeight: 300 }}>Vistara</h2>
        <p style={{ fontSize: 10, letterSpacing: "0.3em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginTop: 4 }}>Admin Panel</p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "24px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
        {nav.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 16px", borderRadius: 12,
              fontSize: 13, fontWeight: 500, letterSpacing: "0.05em",
              transition: "all 0.2s", cursor: "pointer", border: "none", textAlign: "left", width: "100%",
              background: active === item.id ? "rgba(255,255,255,0.10)" : "transparent",
              color: active === item.id ? "#fff" : "rgba(255,255,255,0.4)",
            }}
            onMouseEnter={e => { if (active !== item.id) { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; } }}
            onMouseLeave={e => { if (active !== item.id) { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.4)"; } }}
          >
            {item.icon}{item.label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: "24px 16px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <button onClick={onLogout}
          style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 12, fontSize: 13, cursor: "pointer", border: "none", width: "100%", background: "transparent", color: "rgba(255,255,255,0.4)", transition: "all 0.2s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#f87171"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.1)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
        >
          <LogOut size={18} />Sign Out
        </button>
      </div>
    </aside>
  );
}

// ══════════════════════════════════════════════════
// STAT CARD
// ══════════════════════════════════════════════════
function StatCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="bg-[#0d0d0d] border border-white/8 rounded-2xl p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] tracking-[3px] text-white/40 uppercase font-bold">{label}</span>
        <div className="text-white/20">{icon}</div>
      </div>
      <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
      <p className="text-[12px] text-white/30">{sub}</p>
    </div>
  );
}

// ══════════════════════════════════════════════════
// DASHBOARD TAB
// ══════════════════════════════════════════════════
function DashboardTab() {
  return (
    <div className="space-y-10">
      <div>
        <p className="text-[11px] tracking-[5px] text-white/30 uppercase mb-2 font-bold">Overview</p>
        <h2 className="text-4xl font-serif italic text-white font-light">Dashboard</h2>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={<TrendingUp size={20}/>} label="Total Catalogue Value" value={`₹${totalRevenue}`} sub="Sum of all product prices" />
        <StatCard icon={<Package    size={20}/>} label="Total Products"        value={`${PRODUCTS.length}`}  sub="Luxury items in collection" />
        <StatCard icon={<Users      size={20}/>} label="Registered Users"      value="—"           sub="No backend connected yet" />
        <StatCard icon={<BarChart3  size={20}/>} label="Avg. Product Price"    value={`₹${avgPrice}`} sub="Across all 24 items" />
      </div>

      <div>
        <p className="text-[11px] tracking-[5px] text-white/30 uppercase mb-4 font-bold">Collection Summary</p>
        <div className="bg-[#0d0d0d] border border-white/8 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-6 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold">ID</th>
                <th className="text-left px-6 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold">Product</th>
                <th className="text-right px-6 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold">Price</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.slice(0, 8).map((p, i) => (
                <tr key={p.id} className={`border-b border-white/5 hover:bg-white/3 transition-colors ${i === 7 ? "border-none" : ""}`}>
                  <td className="px-6 py-4 text-white/30 font-mono text-[12px]">#{String(p.id).padStart(3, "0")}</td>
                  <td className="px-6 py-4 text-white/80 font-medium">{p.name}</td>
                  <td className="px-6 py-4 text-white text-right font-bold tracking-widest">{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-6 py-4 border-t border-white/5">
            <p className="text-white/20 text-[12px]">Showing 8 of {PRODUCTS.length} — switch to Products tab for full list.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
// PRODUCTS TAB
// ══════════════════════════════════════════════════
function ProductsTab() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] tracking-[5px] text-white/30 uppercase mb-2 font-bold">Inventory</p>
        <h2 className="text-4xl font-serif italic text-white font-light">All Products</h2>
      </div>

      <div className="bg-[#0d0d0d] border border-white/8 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left px-5 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold">ID</th>
              <th className="text-left px-5 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold">Image</th>
              <th className="text-left px-5 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold">Name</th>
              <th className="text-left px-5 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold hidden lg:table-cell">Edition</th>
              <th className="text-right px-5 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold">Price</th>
              <th className="text-center px-5 py-4 text-[11px] tracking-widest text-white/30 uppercase font-bold hidden md:table-cell">Status</th>
            </tr>
          </thead>
          <tbody>
            {PRODUCTS.map((p, i) => (
              <motion.tr
                key={p.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.025 }}
                className="border-b border-white/5 hover:bg-white/[0.03] transition-colors last:border-none"
              >
                <td className="px-5 py-3 text-white/30 font-mono text-[12px]">#{String(p.id).padStart(3,"0")}</td>
                <td className="px-5 py-3">
                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover opacity-80" />
                </td>
                <td className="px-5 py-3 text-white/80 font-medium">{p.name}</td>
                <td className="px-5 py-3 text-white/30 text-[12px] uppercase tracking-widest hidden lg:table-cell">Premium</td>
                <td className="px-5 py-3 text-white text-right font-bold tracking-wider">{p.price}</td>
                <td className="px-5 py-3 text-center hidden md:table-cell">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-[11px] font-bold uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    In Stock
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
// ROOT COMPONENT
// ══════════════════════════════════════════════════
export default function AdminDashboard() {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");

  useEffect(() => {
    setIsAuth(sessionStorage.getItem(SESSION_KEY) === "1");
  }, []);

  const handleLogin  = () => setIsAuth(true);
  const handleLogout = () => { sessionStorage.removeItem(SESSION_KEY); setIsAuth(false); };

  // SSR guard
  if (isAuth === null) return <div style={{ flex: 1, background: "#050505" }} />;

  // ── LOGIN ──
  if (!isAuth) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#050505" }}>
        <AdminLogin onLogin={handleLogin} />
      </div>
    );
  }

  // ── DASHBOARD ──
  return (
    <div style={{ display: "flex", flex: 1, width: "100%", background: "#050505", color: "#fff", overflow: "hidden" }}>
      <Sidebar active={activeTab} setActive={setActiveTab} onLogout={handleLogout} />

      {/* Scrollable main area */}
      <main style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Top bar */}
        <header className="sticky top-0 z-10 border-b border-white/5 backdrop-blur-md px-10 py-5 flex items-center justify-between" style={{ background: "rgba(5,5,5,0.85)" }}>
          <p className="text-[11px] tracking-[5px] text-white/30 uppercase font-bold">
            {activeTab === "dashboard" ? "Overview" : "Inventory"}
          </p>
          <div className="flex items-center gap-2 text-white/20">
            <Diamond size={13}/><Crown size={13}/><Star size={13}/>
          </div>
        </header>

        {/* Page content */}
        <div className="px-10 py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === "dashboard" ? <DashboardTab /> : <ProductsTab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
