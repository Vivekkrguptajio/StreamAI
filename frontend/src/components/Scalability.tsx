export default function Scalability() {
    const nodes = [
        { id: 1, cx: "25%", cy: "45%", size: 6 },  // NA West
        { id: 2, cx: "42%", cy: "35%", size: 6 },  // NA East
        { id: 3, cx: "32%", cy: "75%", size: 6 },  // SA
        { id: 4, cx: "52%", cy: "38%", size: 6 },  // EU
        { id: 5, cx: "70%", cy: "55%", size: 6 },  // Asia
        { id: 6, cx: "78%", cy: "68%", size: 6 }   // OCE
    ];

    const connections = [
        { from: 1, to: 2 },
        { from: 1, to: 3 },
        { from: 2, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 }
    ];

    return (
        <section className="py-24 px-8 relative z-10 w-full max-w-[1400px] mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
                    Scalability <span className="text-cyan-400">Across the Globe</span>
                </h2>
                <p className="text-gray-400 text-lg">
                    Deploy to any region. Stream AI is cloud-agnostic and built for global distribution.
                </p>
            </div>

            {/* The Map Background Layer: Dotted Vertical Lines representing a world map */}
            {/* Added a glowing cyan boundary and dark background to the container */}
            <div className="relative w-full max-w-5xl mx-auto h-[450px] bg-[#0B0F19]/80 border border-cyan-800/60 rounded-3xl flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.08)] backdrop-blur-md">

                {/* Simulated World Map using repeating SVG dashes */}
                {/* This is an abstract representation of continents using varying opacity/height vertical bars */}
                <svg className="absolute inset-0 w-full h-full opacity-30 mix-blend-screen pointer-events-none rounded-3xl" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    {/* Repeated dashed pattern to fill background. We create an artificial visual pattern of a map. */}
                    <pattern id="dot-grid" x="0" y="0" width="12" height="100%" patternUnits="userSpaceOnUse">
                        <line x1="6" y1="0" x2="6" y2="100%" stroke="currentColor" strokeWidth="2" strokeDasharray="3 6" className="text-cyan-400" />
                    </pattern>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#dot-grid)"
                        mask="url(#map-mask)" />

                    {/* Mask to simulate continental shapes over the grid */}
                    <mask id="map-mask">
                        <rect width="100%" height="100%" fill="black" />
                        {/* North America */}
                        <ellipse cx="20%" cy="30%" rx="12%" ry="15%" fill="white" filter="blur(15px)" />
                        {/* South America */}
                        <ellipse cx="30%" cy="70%" rx="8%" ry="20%" fill="white" filter="blur(12px)" />
                        {/* Europe/Africa */}
                        <ellipse cx="52%" cy="45%" rx="10%" ry="35%" fill="white" filter="blur(15px)" />
                        {/* Asia */}
                        <ellipse cx="75%" cy="35%" rx="15%" ry="20%" fill="white" filter="blur(18px)" />
                        {/* Australia */}
                        <ellipse cx="85%" cy="75%" rx="8%" ry="10%" fill="white" filter="blur(10px)" />
                    </mask>
                </svg>

                {/* Dynamic Styles for Map Animations */}
                <style dangerouslySetInnerHTML={{
                    __html: `
          @keyframes drawLine {
            0% { stroke-dashoffset: 1000; opacity: 0; }
            10% { opacity: 1; }
            80% { stroke-dashoffset: 0; opacity: 1; }
            100% { stroke-dashoffset: 0; opacity: 0; }
          }
          @keyframes pulseGlow {
            0%, 100% { opacity: 0.1; transform: scale(0.8); }
            30%, 50% { opacity: 0.9; transform: scale(1.3); }
          }
          .animate-draw-line {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
            animation: drawLine 6s linear infinite;
          }
          .animate-pulse-glow {
            transform-origin: center;
            animation: pulseGlow 5s ease-in-out infinite;
          }
        `}} />

                {/* Nodes & Connections Layer */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">
                    {/* Draw Stark Glowing Connecting Lines */}
                    {connections.map((conn, idx) => {
                        const fromNode = nodes.find(n => n.id === conn.from);
                        const toNode = nodes.find(n => n.id === conn.to);
                        if (!fromNode || !toNode) return null;

                        return (
                            <line
                                key={`line-${idx}`}
                                x1={fromNode.cx}
                                y1={fromNode.cy}
                                x2={toNode.cx}
                                y2={toNode.cy}
                                stroke="#22d3ee" // Cyan tinted line instead of pure white to match theme
                                strokeWidth="1.5"
                                className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line"
                                style={{ animationDelay: `${idx * 1.2}s` }}
                            />
                        );
                    })}

                    {/* Nodes heading out to boundaries to simulate a larger network */}
                    <line x1="25%" y1="45%" x2="0%" y2="40%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line" style={{ animationDelay: "2.5s" }} />
                    <line x1="25%" y1="45%" x2="20%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line opacity-60" style={{ animationDelay: "4.8s" }} />

                    <line x1="42%" y1="35%" x2="45%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line opacity-80" style={{ animationDelay: "1.5s" }} />

                    <line x1="32%" y1="75%" x2="30%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line" style={{ animationDelay: "3.2s" }} />
                    <line x1="32%" y1="75%" x2="20%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line opacity-50" style={{ animationDelay: "5.1s" }} />

                    <line x1="52%" y1="38%" x2="55%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line" style={{ animationDelay: "2.1s" }} />
                    <line x1="52%" y1="38%" x2="45%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line opacity-40" style={{ animationDelay: "4s" }} />

                    <line x1="70%" y1="55%" x2="80%" y2="0%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line opacity-70" style={{ animationDelay: "1s" }} />
                    <line x1="70%" y1="55%" x2="100%" y2="50%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line" style={{ animationDelay: "3s" }} />
                    <line x1="70%" y1="55%" x2="60%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line opacity-50" style={{ animationDelay: "2.6s" }} />

                    <line x1="78%" y1="68%" x2="85%" y2="100%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line" style={{ animationDelay: "1.4s" }} />
                    <line x1="78%" y1="68%" x2="100%" y2="75%" stroke="#22d3ee" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-draw-line opacity-80" style={{ animationDelay: "0.8s" }} />

                    {/* Draw Glowing Nodes */}
                    {nodes.map((node, idx) => {
                        // Stagger delays so only 2-3 glow intensely at any one time (based on a 5s loop)
                        const staggeredDelays = ["0s", "1.5s", "3s", "0.5s", "2s", "3.5s"];
                        return (
                            <g key={`node-${node.id}`} style={{ transformOrigin: `${node.cx} ${node.cy}` }}>
                                {/* Huge soft cyan outer glow (Animated) */}
                                <circle
                                    cx={node.cx}
                                    cy={node.cy}
                                    r={node.size * 3.5}
                                    fill="rgba(34, 211, 238, 0.4)"
                                    style={{
                                        filter: "blur(6px)",
                                        transformOrigin: `${node.cx} ${node.cy}`,
                                        animationDelay: staggeredDelays[idx]
                                    }}
                                    className="animate-pulse-glow"
                                />
                                {/* Translucent dark gap ring */}
                                <circle
                                    cx={node.cx}
                                    cy={node.cy}
                                    r={node.size + 4}
                                    fill="#030610"
                                />
                                {/* Solid white enclosing ring */}
                                <circle
                                    cx={node.cx}
                                    cy={node.cy}
                                    r={node.size + 2}
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2.5"
                                    className="drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]"
                                />
                                {/* Inner bright cyan dot */}
                                <circle
                                    cx={node.cx}
                                    cy={node.cy}
                                    r={node.size - 1}
                                    fill="#22d3ee" // Cyan-400
                                    className="drop-shadow-[0_0_6px_rgba(34,211,238,1)]"
                                />
                            </g>
                        );
                    })}
                </svg>
            </div>
        </section>
    );
}
