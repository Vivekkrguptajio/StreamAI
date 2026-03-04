export default function Features() {
    const cards = [
        {
            title: "Latency & Slowness",
            description: "Traditional polling-based chat systems create unacceptable delays that frustrate users and kill engagement.",
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
            )
        },
        {
            title: "Server Overload",
            description: "Monolithic architectures buckle under concurrent connections, leading to downtime when you need uptime most.",
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                    <line x1="6" y1="6" x2="6.01" y2="6"></line>
                    <line x1="6" y1="18" x2="6.01" y2="18"></line>
                </svg>
            )
        },
        {
            title: "Information Overwhelm",
            description: "Hundreds of unread messages pile up with no intelligent way to surface what actually matters.",
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    <line x1="9" y1="10" x2="15" y2="10"></line>
                    <line x1="12" y1="10" x2="12" y2="10.01"></line>
                </svg>
            )
        }
    ];

    return (
        <section className="py-24 px-8 relative z-10 w-full max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-[40px] font-bold text-white mb-6 tracking-tight">
                    Why Traditional Chat <span className="text-cyan-400">Fails at Scale</span>
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    Legacy communication platforms weren't built for the demands of modern, distributed teams.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card, index) => (
                    <div key={index} className="bg-gray-900/40 border border-gray-800/80 rounded-2xl p-8 hover:bg-gray-800/50 transition-colors backdrop-blur-sm group">
                        <div className="w-12 h-12 rounded-xl bg-[#030610] flex items-center justify-center text-cyan-400 mb-6 border border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300">
                            {card.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-[15px]">
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
