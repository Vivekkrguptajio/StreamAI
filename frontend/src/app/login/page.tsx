"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Login failed");
            toast.success(`Welcome back, ${data.user?.name || data.user?.email}! 🎉`);
        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex">
            {/* ─── Left Panel: Login Form ─── */}
            <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 relative z-10">
                <div className="absolute inset-0 bg-[#030610] bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                <div className="w-full max-w-sm relative z-10">
                    <Link href="/" className="inline-flex items-center gap-2 mb-10">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-cyan-400" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                        <span className="text-lg font-bold text-white">Stream<span className="text-cyan-400">AI</span></span>
                    </Link>

                    <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Welcome back</h1>
                    <p className="text-sm text-gray-400 mb-8">Enter your credentials to access your account.</p>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-widest">Email</label>
                            <input id="email" name="email" type="email" autoComplete="email" required
                                value={email} onChange={(e) => setEmail(e.target.value)}
                                className="block w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-gray-700/60 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/40 transition text-sm"
                                placeholder="you@example.com" />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label htmlFor="password" className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">Password</label>
                                <a href="#" className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">Forgot password?</a>
                            </div>
                            <input id="password" name="password" type="password" autoComplete="current-password" required
                                value={password} onChange={(e) => setPassword(e.target.value)}
                                className="block w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-gray-700/60 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/40 transition text-sm"
                                placeholder="••••••••" />
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                            <input id="remember" name="remember" type="checkbox"
                                className="h-4 w-4 rounded border-gray-700 bg-white/5 text-cyan-500 focus:ring-cyan-500/40" />
                            <label htmlFor="remember" className="text-sm text-gray-400">Remember me for 30 days</label>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full mt-2 py-3 rounded-xl bg-cyan-400 text-black font-bold text-sm hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_30px_rgba(34,211,238,0.45)] disabled:opacity-60 disabled:cursor-not-allowed">
                            {loading ? "Signing in…" : "Sign in →"}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-500">
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="text-white font-semibold hover:text-cyan-400 transition-colors">Create one</Link>
                    </p>
                </div>
            </div>

            {/* ─── Right Panel: Animated Map ─── */}
            <div className="hidden lg:flex flex-1 relative overflow-hidden bg-[#070C18] border-l border-gray-800/50">
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <pattern id="lg-grid" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                        <circle cx="1" cy="1" r="1" fill="#22d3ee" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#lg-grid)" />
                </svg>

                <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-cyan-500/10 blur-[80px] pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-cyan-400/8 blur-[60px] pointer-events-none" />

                <style dangerouslySetInnerHTML={{
                    __html: `
          @keyframes drawL { 0%{stroke-dashoffset:1000;opacity:0} 10%{opacity:1} 80%{stroke-dashoffset:0;opacity:1} 100%{stroke-dashoffset:0;opacity:0} }
          @keyframes pulseL { 0%,100%{opacity:.15;transform:scale(.8)} 50%{opacity:1;transform:scale(1.4)} }
          .dl { stroke-dasharray:1000;stroke-dashoffset:1000;animation:drawL 6s linear infinite; }
          .pl { animation:pulseL 4s ease-in-out infinite; transform-origin:center; }
        `}} />

                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    {[
                        ["22%", "40%", "40%", "30%", "0s"], ["22%", "40%", "28%", "70%", "1.2s"],
                        ["40%", "30%", "55%", "35%", "2.4s"], ["55%", "35%", "72%", "52%", "3.6s"],
                        ["72%", "52%", "80%", "65%", "4.8s"], ["22%", "40%", "0%", "38%", "2.2s"],
                        ["55%", "35%", "58%", "0%", "1.8s"], ["72%", "52%", "100%", "48%", "3.1s"],
                    ].map(([x1, y1, x2, y2, delay], i) => (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#22d3ee" strokeWidth="1.5" className="dl" style={{ animationDelay: delay }} />
                    ))}
                    {[
                        ["22%", "40%", "0s"], ["40%", "30%", "1.5s"], ["28%", "70%", "3s"],
                        ["55%", "35%", "0.5s"], ["72%", "52%", "2s"], ["80%", "65%", "3.5s"],
                    ].map(([cx, cy, delay], i) => (
                        <g key={i}>
                            <circle cx={cx} cy={cy} r="18" fill="rgba(34,211,238,0.18)" className="pl" style={{ animationDelay: delay }} />
                            <circle cx={cx} cy={cy} r="9" fill="#030610" />
                            <circle cx={cx} cy={cy} r="7" fill="none" stroke="white" strokeWidth="2" />
                            <circle cx={cx} cy={cy} r="4" fill="#22d3ee" />
                        </g>
                    ))}
                </svg>
            </div>
        </div>
    );
}
