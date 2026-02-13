import React from 'react';
import { motion } from 'framer-motion';
import {
    Filter, Headset, ShoppingBag, TrendingUp,
    ShieldCheck, Zap
} from 'lucide-react';

const phases = [
    {
        id: "phase1",
        name: "Phase 1: Intelligent Lead Qualification",
        timeline: "Months 7-9",
        icon: Filter,
        color: "#06B6D4", // Cyan
        description: "A data-driven lead qualification and routing system that maximizes conversion rates.",
        details: {
            mechanism: [
                "Data Collection: Track every inquiry source",
                "AI Scoring: Filter by budget, urgency, and fit",
                "Pay-Per-Lead: Client pays for quality, not just quantity"
            ],
            revenue: {
                label: "Conservative Monthly Profit",
                amount: "52,500 AED",
                yourShare: "10,500 AED"
            }
        }
    },
    {
        id: "phase2",
        name: "Phase 2: Full-Service Sales Outsourcing",
        timeline: "Months 10-12",
        icon: Headset,
        color: "#10B981", // Emerald
        description: "We don't just generate leads - we close them. Complete sales outsourcing on commission.",
        details: {
            mechanism: [
                "End-to-End: We hire, train, and manage sales reps",
                "Commission Model: 10-20% of closed deals",
                "Risk-Free for Clients: They pay zero unless we close"
            ],
            revenue: {
                label: "Projected Monthly Profit (10 clients)",
                amount: "50,000 AED",
                yourShare: "10,000 AED"
            }
        }
    },
    {
        id: "phase3",
        name: "Phase 3: ZORX Apparel E-commerce",
        timeline: "Months 13-18",
        icon: ShoppingBag,
        color: "#A855F7", // Purple
        description: "Custom-designed printed t-shirts celebrating Dubai culture, events, and visitor experiences.",
        details: {
            mechanism: [
                "Print-on-Demand: Low inventory risk",
                "Target Markets: Tourists, Residents, Events",
                "Marketing Advantage: We use our own agency to scale it"
            ],
            revenue: {
                label: "Optimistic Monthly Profit (Year 2)",
                amount: "95,000 AED",
                yourShare: "19,000 AED"
            }
        }
    }
];

const FutureVision: React.FC = () => {


    return (
        <section className="py-24 bg-black relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0c0c14] to-black" />
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400"
                    >
                        The ZORX Vision: Beyond 6 Months
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-400"
                    >
                        Building a Marketing Ecosystem: From agency to full-service growth partner.
                    </motion.p>
                </div>

                {/* Three Phases */}
                <div className="grid lg:grid-cols-3 gap-8 mb-32">
                    {phases.map((phase, index) => (
                        <motion.div
                            key={phase.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`relative group rounded-3xl p-1 bg-gradient-to-br from-white/10 to-white/5 hover:from-${phase.color} hover:to-purple-500/50 transition-all duration-500`}
                        >
                            <div className="bg-[#0A0A0A] h-full rounded-[22px] p-8 relative overflow-hidden">
                                {/* Hover Glow */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                                    style={{ background: `radial-gradient(circle at center, ${phase.color}, transparent 70%)` }}
                                />

                                <div className="relative z-10">
                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div
                                            className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300"
                                            style={{ color: phase.color }}
                                        >
                                            <phase.icon size={32} />
                                        </div>
                                        <span className="text-xs font-mono py-1 px-3 rounded-full bg-white/5 border border-white/10 text-gray-400">
                                            {phase.timeline}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-4 min-h-[64px]">{phase.name}</h3>
                                    <p className="text-gray-400 mb-8 min-h-[72px]">{phase.description}</p>

                                    {/* Detailed Mechanism */}
                                    <div className="space-y-4 mb-8">
                                        {phase.details.mechanism.map((item, i) => (
                                            <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-white/20" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Revenue Box */}
                                    <div className="p-4 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 group-hover:border-white/20 transition-colors">
                                        <div className="text-xs text-gray-500 uppercase mb-1">{phase.details.revenue.label}</div>
                                        <div className="flex justify-between items-end">
                                            <span className="text-2xl font-bold text-white">{phase.details.revenue.amount}</span>
                                            <div className="text-right">
                                                <div className="text-[10px] text-gray-500 uppercase">Your Share</div>
                                                <div className="text-sm font-bold" style={{ color: phase.color }}>{phase.details.revenue.yourShare}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Master Section: Compounding Effect */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-[3rem] p-8 md:p-16 border border-white/10 relative overflow-hidden text-center"
                >
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                    <h3 className="text-3xl md:text-5xl font-bold mb-8 relative z-10 text-white">
                        The Compounding Effect <span className="text-emerald-400">Month 18</span>
                    </h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 mb-12">
                        {[
                            { label: "Core Agency", val: "80K", sub: "Profit/mo" },
                            { label: "Lead System", val: "50K", sub: "Profit/mo" },
                            { label: "Sales Outsourcing", val: "40K", sub: "Profit/mo" },
                            { label: "Apparel Brand", val: "25K", sub: "Profit/mo" },
                        ].map((item, i) => (
                            <div key={i} className="bg-black/40 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                                <div className="text-gray-400 text-sm mb-2">{item.label}</div>
                                <div className="text-3xl font-bold text-white mb-1">{item.val}</div>
                                <div className="text-emerald-400 text-xs">{item.sub}</div>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 p-8 rounded-2xl relative z-10 backdrop-blur-md">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="text-left">
                                <div className="text-gray-400 mb-1 uppercase tracking-widest text-sm">Total Monthly Profit</div>
                                <div className="text-5xl font-bold text-white">195,000 <span className="text-2xl text-gray-500">AED</span></div>
                            </div>
                            <div className="h-16 w-px bg-white/10 hidden md:block" />
                            <div className="text-left md:text-right">
                                <div className="text-emerald-400 mb-1 uppercase tracking-widest text-sm font-bold">Your 20% Share</div>
                                <div className="text-4xl font-bold text-emerald-400">39,000 <span className="text-xl">AED/mo</span></div>
                                <div className="text-gray-500 text-xs mt-2">Annualized: 468,000 AED</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 flex flex-wrap justify-center gap-4 relative z-10">
                        {["Diversified Income", "Asset Value Growth", "Passive Potential", "Ecosystem Scale"].map((tag, i) => (
                            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm">
                                <ShieldCheck size={16} className="text-emerald-400" />
                                {tag}
                            </div>
                        ))}
                    </div>

                </motion.div>



            </div>
        </section>
    );
};

export default FutureVision;
