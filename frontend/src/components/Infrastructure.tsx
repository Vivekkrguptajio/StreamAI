export default function Infrastructure() {
    const techStack = [
        {
            title: "Redis Speed",
            description: "Ultra-fast presence tracking and message delivery with sub-millisecond latency.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
            )
        },
        {
            title: "Kafka Reliability",
            description: "Zero data loss asynchronous message queuing with guaranteed ordering.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
            )
        },
        {
            title: "Docker Ready",
            description: "Containerized microservices architecture, ready to deploy on any cloud provider.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
            )
        },
        {
            title: "CI/CD Pipelines",
            description: "Automated testing and deployment with GitHub Actions — push to deploy.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                    <path d="M3 3v5h5"></path>
                </svg>
            )
        }
    ];

    return (
        <section className="py-24 px-8 relative z-10 w-full max-w-[1400px] mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
                    Built for the <span className="text-cyan-400">2026 Infrastructure</span>
                </h2>
                <p className="text-gray-400 text-lg">
                    Enterprise-grade technologies under the hood, designed for scale from day one.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {techStack.map((tech, idx) => (
                    <div
                        key={idx}
                        className="relative group rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 bg-[#0B0F19]/50 border border-gray-800/80 hover:bg-[#0B0F19]/90 hover:border-cyan-800/60 hover:shadow-[0_0_30px_rgba(34,211,238,0.05)]"
                    >
                        {/* The Icon Container */}
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 bg-gray-800/40 text-cyan-500/80 border border-gray-800/50 group-hover:bg-transparent group-hover:text-cyan-400 group-hover:border-cyan-400/30 group-hover:shadow-[inset_0_0_20px_rgba(34,211,238,0.1),_0_0_20px_rgba(34,211,238,0.2)]">
                            {tech.icon}
                        </div>

                        <h3 className="text-lg font-bold text-white mb-3">
                            {tech.title}
                        </h3>

                        <p className="text-gray-400 text-[15px] leading-relaxed">
                            {tech.description}
                        </p>

                        <div className="absolute inset-0 bg-cyan-400/5 blur-[80px] rounded-full pointer-events-none -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                ))}
            </div>
        </section>
    );
}
