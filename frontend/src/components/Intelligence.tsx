export default function Intelligence() {
    const mockMessages = [
        "Can we reschedule the deploy?",
        "Redis cache is warmed up",
        "Kafka consumer lag at 0",
        "Docker images pushed to ECR",
        "Load tests look solid"
    ];

    return (
        <section className="py-24 px-8 relative z-10 w-full max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-[40px] font-bold text-white tracking-tight">
                    The Intelligence <span className="text-cyan-400">You Need</span>
                </h2>
            </div>

            <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
                {/* Left Side: Mock UI Window */}
                <div className="flex-1 w-full max-w-xl mx-auto lg:mx-0">
                    <div className="bg-[#0B0F19]/80 border border-gray-800/80 rounded-2xl p-6 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-md">

                        {/* Window Header */}
                        <div className="flex items-center gap-2 mb-6 text-gray-400 font-medium text-sm">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            Smart Summarizer
                        </div>

                        {/* Mocked Chat Messages */}
                        <div className="space-y-3 mb-6">
                            {/* User 1 Message */}
                            <div className="flex items-start gap-2.5">
                                <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/30 mt-0.5">
                                    <span className="text-blue-400 text-[10px] font-bold">AL</span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-baseline gap-2 mb-0.5">
                                        <span className="text-gray-300 font-medium text-[13px]">Alex</span>
                                        <span className="text-gray-600 text-[10px]">10:42 AM</span>
                                    </div>
                                    <div className="bg-gray-800/40 border border-gray-700/50 rounded-2xl rounded-tl-sm px-3.5 py-2 text-[13px] text-gray-400">
                                        Can we reschedule the deploy? Kafka consumer lag is suddenly spiking.
                                    </div>
                                </div>
                            </div>

                            {/* User 2 Message */}
                            <div className="flex items-start gap-2.5">
                                <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30 mt-0.5">
                                    <span className="text-emerald-400 text-[10px] font-bold">SJ</span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-baseline gap-2 mb-0.5">
                                        <span className="text-gray-300 font-medium text-[13px]">Sarah</span>
                                        <span className="text-gray-600 text-[10px]">10:45 AM</span>
                                    </div>
                                    <div className="bg-gray-800/40 border border-gray-700/50 rounded-2xl rounded-tl-sm px-3.5 py-2 text-[13px] text-gray-400">
                                        Hold on, checking logs. Looks like Redis cache is warmed up now.
                                    </div>
                                </div>
                            </div>

                            {/* User 3 Message */}
                            <div className="flex items-start gap-2.5">
                                <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30 mt-0.5">
                                    <span className="text-purple-400 text-[10px] font-bold">MK</span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-baseline gap-2 mb-0.5">
                                        <span className="text-gray-300 font-medium text-[13px]">Mike</span>
                                        <span className="text-gray-600 text-[10px]">10:48 AM</span>
                                    </div>
                                    <div className="bg-gray-800/40 border border-gray-700/50 rounded-2xl rounded-tl-sm px-3.5 py-2 text-[13px] text-gray-400 leading-snug">
                                        Okay, lag is back to 0. Docker images are pushed to ECR. Load tests look solid. We are green for production.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Summary Output */}
                        <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-xl p-5">
                            <div className="flex items-center gap-2 text-cyan-400 font-semibold mb-4 text-sm">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                    <line x1="9" y1="10" x2="15" y2="10"></line>
                                    <line x1="12" y1="10" x2="12" y2="10.01"></line>
                                </svg>
                                AI Summary Generated
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                                    <p className="text-gray-300 text-[15px]">
                                        <span className="text-white font-medium">Deploy rescheduled</span> — team aligned
                                    </p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                                    <p className="text-gray-300 text-[15px]">
                                        <span className="text-white font-medium">Infrastructure ready:</span> cache warm, zero consumer lag
                                    </p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                                    <p className="text-gray-300 text-[15px]">
                                        <span className="text-white font-medium">Load tests passed</span> — green for production
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right Side: Text & Stats */}
                <div className="flex-1 w-full max-w-xl mx-auto lg:mx-0">
                    <h3 className="text-3xl md:text-3xl font-bold text-white mb-6">
                        AI-Powered Smart Summarization
                    </h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-10">
                        Cut through the noise. Stream AI's built-in intelligence distills long conversations into actionable bullet points — so you get instant context without reading hundreds of messages.
                    </p>

                    <div className="flex items-center gap-4 text-gray-400 border-t border-gray-800/80 pt-8">
                        <div className="text-2xl">
                            <span className="text-cyan-400 font-bold text-3xl">50</span> messages in
                        </div>
                        <div className="text-cyan-400">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </div>
                        <div className="text-2xl">
                            <span className="text-cyan-400 font-bold text-3xl">3</span> key takeaways
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
