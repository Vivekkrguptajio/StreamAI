"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    if (pathname === '/login' || pathname === '/signup') {
        return null;
    }

    return (
        <nav className="bg-[#0B0F19]/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800/50 w-full">
            <div className="max-w-[1400px] mx-auto flex items-center justify-between px-8 py-4">
                {/* Logo Section matched to Footer design */}
                <div className="flex items-center gap-2">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-cyan-400" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                    </svg>
                    <span className="text-xl font-bold tracking-tight text-white">
                        Stream<span className="text-cyan-400">AI</span>
                    </span>
                </div>

                {/* Center Nav Links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                    <Link href="#features" className="hover:text-white transition-colors">Features</Link>
                    <Link href="#intelligence" className="hover:text-white transition-colors">Intelligence</Link>
                    <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
                    <Link href="#" className="hover:text-white transition-colors">Documentation</Link>
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-6 text-sm font-medium">
                    <Link href="#" className="text-gray-300 hover:text-white transition-colors hidden sm:block">Try Demo</Link>
                    <Link href="/login" className="bg-cyan-400 text-black px-6 py-2.5 rounded-full hover:bg-cyan-300 font-bold transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]">
                        Sign In
                    </Link>
                </div>
            </div>
        </nav>
    );
}
