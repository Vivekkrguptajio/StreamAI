import React from 'react';

export default function Pricing() {
    const tiers = [
        {
            name: "Starter",
            description: "Perfect for side projects and hobbyists.",
            price: "₹0",
            period: "/ month",
            features: [
                "Up to 1,000 MAUs",
                "Community Support",
                "Core Chat Features",
                "7-day Message Retention"
            ],
            buttonText: "Start for Free",
            isPopular: false
        },
        {
            name: "Pro",
            description: "Everything you need for growing startups.",
            price: "₹999",
            period: "/ month",
            features: [
                "Up to 50,000 MAUs",
                "Priority Email Support",
                "AI Fallback Summaries",
                "Unlimited Retention",
                "Custom UI Themes"
            ],
            buttonText: "Get Started",
            isPopular: true
        },
        {
            name: "Enterprise",
            description: "Custom infrastructure for large applications.",
            price: "Custom",
            period: "",
            features: [
                "Unlimited MAUs",
                "24/7 Phone Support",
                "Dedicated Success Manager",
                "SLA Guarantee (99.999%)",
                "On-premise Deployment Options"
            ],
            buttonText: "Contact Sales",
            isPopular: false
        }
    ];

    return (
        <section className="py-24 px-8 relative z-10 w-full max-w-[1400px] mx-auto" id="pricing">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
                    Simple, <span className="text-cyan-400">Transparent</span> Pricing
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    Scale your chat infrastructure effortlessly. Start for free and upgrade as your user base grows.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                {tiers.map((tier, idx) => (
                    <div
                        key={idx}
                        className={`
              relative rounded-3xl p-8 flex flex-col transition-all duration-300
              ${tier.isPopular
                                ? 'bg-[#0B0F19]/90 border-2 border-cyan-500/50 shadow-[0_0_40px_rgba(34,211,238,0.15)] scale-105 md:-mt-8'
                                : 'bg-[#0B0F19]/50 border border-gray-800/80 hover:bg-[#0B0F19]/80 hover:border-cyan-800/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.05)]'}
            `}
                    >
                        {/* "Most Popular" Badge */}
                        {tier.isPopular && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-950 border border-cyan-400 text-cyan-400 text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                                Most Popular
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                            <p className="text-gray-400 text-sm">{tier.description}</p>
                        </div>

                        <div className="mb-8 flex items-baseline">
                            <span className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                                {tier.price}
                            </span>
                            <span className="text-gray-500 font-medium ml-2">
                                {tier.period}
                            </span>
                        </div>

                        <ul className="mb-8 flex-1 space-y-4">
                            {tier.features.map((feature, fIdx) => (
                                <li key={fIdx} className="flex items-center text-gray-300">
                                    <svg className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button className={`
              w-full py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300
              ${tier.isPopular
                                ? 'bg-cyan-500 text-slate-900 hover:bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]'
                                : 'bg-transparent text-white border border-gray-600 hover:border-cyan-400 hover:text-cyan-400'}
            `}>
                            {tier.buttonText}
                        </button>

                        {/* Background Glow for popular card */}
                        {tier.isPopular && (
                            <div className="absolute inset-0 bg-cyan-400/5 blur-[100px] pointer-events-none -z-10 rounded-3xl"></div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
