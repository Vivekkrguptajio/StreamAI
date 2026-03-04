import Image from 'next/image';
import heroVisual from '../assests/hero-visual.png';

export default function Hero() {
    return (
        <div className="max-w-7xl mx-auto px-8 py-20 flex flex-col lg:flex-row items-center justify-between gap-12 pt-16">
            {/* Left Content */}
            <div className="flex-1 max-w-2xl z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-800 bg-gray-900/40 text-xs font-medium text-cyan-400 mb-8 backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    Now in Public Beta
                </div>

                <h1 className="text-5xl lg:text-[64px] font-extrabold leading-[1.1] tracking-tight text-white mb-6">
                    Engage Faster. <span className="text-cyan-400">Scale Smarter.</span><br />Stream AI.
                </h1>

                <p className="text-gray-400 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl pr-4">
                    The next-generation chat engine. Real-time WebSockets, Redis speed, Kafka reliability, and AI-powered intelligence — containerized for the 2026 cloud.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                    <button className="flex items-center gap-2 bg-cyan-400 text-black px-6 py-3.5 rounded-lg font-semibold hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] group">
                        Launch Live Demo
                        <svg className="group-hover:translate-x-1 transition-transform" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>

                    <button className="flex items-center gap-2 px-6 py-3.5 rounded-lg font-medium text-gray-300 bg-transparent border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                        View on GitHub
                    </button>
                </div>
            </div>

            {/* Right Map Visualization (Replacing Static Image) */}
            <div className="flex-1 w-full relative z-10 max-w-xl lg:max-w-none ml-auto mt-12 lg:mt-0 xl:scale-110 xl:ml-8">
                <div className="relative w-full h-[300px] lg:h-[350px] w-[110%] -mr-[10%] bg-[#0B0F19]/80 border border-cyan-800/60 rounded-2xl flex items-center justify-center overflow-hidden shadow-[0_0_80px_rgba(34,211,238,0.15)] backdrop-blur-md">

                    {/* Simulated World Map using repeating SVG dashes */}
                    <svg className="absolute inset-0 w-full h-full opacity-30 mix-blend-screen pointer-events-none rounded-3xl" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                        <pattern id="dot-grid-hero" x="0" y="0" width="12" height="100%" patternUnits="userSpaceOnUse">
                            <line x1="6" y1="0" x2="6" y2="100%" stroke="currentColor" strokeWidth="2" strokeDasharray="3 6" className="text-cyan-400" />
                        </pattern>
                        <rect x="0" y="0" width="100%" height="100%" fill="url(#dot-grid-hero)" mask="url(#map-mask-hero)" />

                        <mask id="map-mask-hero">
                            <rect width="100%" height="100%" fill="black" />
                            <ellipse cx="20%" cy="30%" rx="12%" ry="15%" fill="white" filter="blur(15px)" />
                            <ellipse cx="30%" cy="70%" rx="8%" ry="20%" fill="white" filter="blur(12px)" />
                            <ellipse cx="52%" cy="45%" rx="10%" ry="35%" fill="white" filter="blur(15px)" />
                            <ellipse cx="75%" cy="35%" rx="15%" ry="20%" fill="white" filter="blur(18px)" />
                            <ellipse cx="85%" cy="75%" rx="8%" ry="10%" fill="white" filter="blur(10px)" />
                        </mask>
                    </svg>

                    {/* Dynamic Styles for Map Animations */}
                    <style dangerouslySetInnerHTML={{
                        __html: `
              @keyframes drawLineHero {
                0% { stroke-dashoffset: 1000; opacity: 0; }
                10% { opacity: 1; }
                80% { stroke-dashoffset: 0; opacity: 1; }
                100% { stroke-dashoffset: 0; opacity: 0; }
              }
              @keyframes pulseGlowHero {
                0%, 100% { opacity: 0.1; transform: scale(0.8); }
                30%, 50% { opacity: 0.9; transform: scale(1.3); }
              }
              .animate-draw-line-hero {
                stroke-dasharray: 1000;
                stroke-dashoffset: 1000;
                animation: drawLineHero 6s linear infinite;
              }
              .animate-pulse-glow-hero {
                transform-origin: center;
                animation: pulseGlowHero 5s ease-in-out infinite;
              }
            `}} />

                    {/* Nodes & Connections Layer */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">

                        {/* Connecting Lines */}
                        <line x1="25%" y1="45%" x2="42%" y2="35%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "0s" }} />
                        <line x1="25%" y1="45%" x2="32%" y2="75%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "1.2s" }} />
                        <line x1="42%" y1="35%" x2="52%" y2="38%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "2.4s" }} />
                        <line x1="52%" y1="38%" x2="70%" y2="55%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "3.6s" }} />
                        <line x1="70%" y1="55%" x2="78%" y2="68%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "4.8s" }} />

                        {/* Outer Boundaries Lines */}
                        <line x1="25%" y1="45%" x2="0%" y2="40%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "2.5s" }} />
                        <line x1="25%" y1="45%" x2="20%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero opacity-60" style={{ animationDelay: "4.8s" }} />
                        <line x1="42%" y1="35%" x2="45%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero opacity-80" style={{ animationDelay: "1.5s" }} />
                        <line x1="32%" y1="75%" x2="30%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "3.2s" }} />
                        <line x1="32%" y1="75%" x2="20%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero opacity-50" style={{ animationDelay: "5.1s" }} />
                        <line x1="52%" y1="38%" x2="55%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "2.1s" }} />
                        <line x1="52%" y1="38%" x2="45%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero opacity-40" style={{ animationDelay: "4s" }} />
                        <line x1="70%" y1="55%" x2="80%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero opacity-70" style={{ animationDelay: "1s" }} />
                        <line x1="70%" y1="55%" x2="100%" y2="50%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "3s" }} />
                        <line x1="70%" y1="55%" x2="60%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero opacity-50" style={{ animationDelay: "2.6s" }} />
                        <line x1="78%" y1="68%" x2="85%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero" style={{ animationDelay: "1.4s" }} />
                        <line x1="78%" y1="68%" x2="100%" y2="75%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line-hero opacity-80" style={{ animationDelay: "0.8s" }} />

                        {/* Nodes */}
                        {[
                            { id: 1, cx: "25%", cy: "45%", size: 6, delay: "0s" },
                            { id: 2, cx: "42%", cy: "35%", size: 6, delay: "1.5s" },
                            { id: 3, cx: "32%", cy: "75%", size: 6, delay: "3s" },
                            { id: 4, cx: "52%", cy: "38%", size: 6, delay: "0.5s" },
                            { id: 5, cx: "70%", cy: "55%", size: 6, delay: "2s" },
                            { id: 6, cx: "78%", cy: "68%", size: 6, delay: "3.5s" }
                        ].map((node) => (
                            <g key={`node-${node.id}`} style={{ transformOrigin: `${node.cx} ${node.cy}` }}>
                                <circle cx={node.cx} cy={node.cy} r={node.size * 3.5} fill="rgba(34, 211, 238, 0.4)" style={{ filter: "blur(6px)", transformOrigin: `${node.cx} ${node.cy}`, animationDelay: node.delay }} className="animate-pulse-glow-hero" />
                                <circle cx={node.cx} cy={node.cy} r={node.size + 4} fill="#030610" />
                                <circle cx={node.cx} cy={node.cy} r={node.size + 2} fill="none" stroke="white" strokeWidth="2.5" className="drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
                                <circle cx={node.cx} cy={node.cy} r={node.size - 1} fill="#22d3ee" className="drop-shadow-[0_0_6px_rgba(34,211,238,1)]" />
                            </g>
                        ))}
                    </svg>
                </div>
            </div>
        </div>
    );
}
