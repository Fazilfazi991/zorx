import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Megaphone, Palette, Video, TrendingUp, Calculator } from 'lucide-react';

const services = [
    {
        id: 1,
        name: "Web Development",
        icon: Globe,
        iconColor: "#3B82F6",
        price: 1000,
        unit: "/CLIENT",
        margin: 80,
        profit: 800,
        description: "Modern, conversion-focused websites",
        category: "one-time",
        hoverTooltip: "Modern, conversion-focused websites"
    },
    {
        id: 2,
        name: "Marketing Service (Recurring)",
        icon: Megaphone,
        iconColor: "#10B981",
        price: 3000,
        unit: "/MONTH PER CLIENT",
        margin: 80,
        profit: 2400,
        description: "Social media, ads, content - ongoing revenue",
        category: "recurring",
        badge: "🔄 RECURRING",
        hoverTooltip: "Social media, ads, content - ongoing revenue"
    },
    {
        id: 3,
        name: "Full Branding Service",
        icon: Palette,
        iconColor: "#A855F7",
        price: 800,
        unit: "/PROJECT",
        margin: 100,
        profit: 800,
        description: "Complete brand identity packages",
        category: "one-time",
        hoverTooltip: "Complete brand identity packages"
    },
    {
        id: 4,
        name: "AI Video Production",
        icon: Video,
        iconColor: "#F97316",
        price: 1000,
        unit: "/VIDEO",
        margin: 50,
        profit: 500,
        description: "Cutting-edge AI video creation",
        category: "one-time",
        badge: "⚡ AI-POWERED",
        hoverTooltip: "Cutting-edge AI video creation"
    }
];

const ServicesPricing: React.FC = () => {
    const [counts, setCounts] = useState({
        webDev: 5,
        marketing: 5,
        branding: 2,
        aiVideo: 10
    });

    const [revenue, setRevenue] = useState(0);
    const [profit, setProfit] = useState(0);
    const [margin, setMargin] = useState(0);

    useEffect(() => {
        const r = (counts.webDev * 1000) + (counts.marketing * 3000) + (counts.branding * 800) + (counts.aiVideo * 1000);
        const p = (counts.webDev * 800) + (counts.marketing * 2400) + (counts.branding * 800) + (counts.aiVideo * 500);
        setRevenue(r);
        setProfit(p);
        setMargin(r > 0 ? Math.round((p / r) * 100) : 0);
    }, [counts]);

    return (
        <section className="py-24 bg-gradient-to-b from-[#0A0A0A] to-[#1A1A2E] relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[128px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[128px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6 text-white"
                    >
                        Services & Profitability
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        High-demand digital services with optimized operational margins.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group relative bg-[#1F1F1F]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-8 hover:border-white/10 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-4 rounded-xl bg-black/50 border border-white/5 group-hover:bg-white/5 transition-colors">
                                        <service.icon className="w-8 h-8 transition-transform duration-500 group-hover:rotate-[360deg]" style={{ color: service.iconColor }} />
                                    </div>
                                    {service.badge && (
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${service.category === 'recurring' ? 'bg-green-500/20 text-green-400 animate-pulse' : 'bg-orange-500/20 text-orange-400'}`}>
                                            {service.badge}
                                        </span>
                                    )}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-4 min-h-[3.5rem] flex items-center">{service.name}</h3>

                                <div className="mb-6">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl font-bold text-secondary">
                                            {new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(service.price)}
                                        </span>
                                    </div>
                                    <span className="text-xs text-gray-500 font-medium tracking-wide">{service.unit}</span>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400">Margin</span>
                                        <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-400 font-bold border border-green-500/20">
                                            {service.margin}%
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm border-t border-white/5 pt-3">
                                        <span className="text-gray-400">Net Profit</span>
                                        <span className="text-white font-bold">
                                            {new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(service.profit)}
                                        </span>
                                    </div>
                                </div>

                                <p className="mt-6 text-sm text-gray-500 leading-relaxed border-t border-white/5 pt-4">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Revenue Calculator */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="bg-zinc-900/50 backdrop-blur-md rounded-3xl border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

                        <div className="flex items-center gap-4 mb-10">
                            <div className="p-3 bg-white/5 rounded-xl text-white">
                                <Calculator className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Revenue Potential Calculator</h3>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-12">
                            <div className="space-y-8">
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-gray-300 font-medium">Websites per month</label>
                                        <span className="text-primary font-bold">{counts.webDev}</span>
                                    </div>
                                    <input
                                        type="range" min="0" max="20" value={counts.webDev}
                                        onChange={(e) => setCounts({ ...counts, webDev: Number(e.target.value) })}
                                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-gray-300 font-medium">Recurring Clients</label>
                                        <span className="text-primary font-bold">{counts.marketing}</span>
                                    </div>
                                    <input
                                        type="range" min="0" max="30" value={counts.marketing}
                                        onChange={(e) => setCounts({ ...counts, marketing: Number(e.target.value) })}
                                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-gray-300 font-medium">Branding Projects</label>
                                        <span className="text-primary font-bold">{counts.branding}</span>
                                    </div>
                                    <input
                                        type="range" min="0" max="15" value={counts.branding}
                                        onChange={(e) => setCounts({ ...counts, branding: Number(e.target.value) })}
                                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-gray-300 font-medium">AI Videos</label>
                                        <span className="text-primary font-bold">{counts.aiVideo}</span>
                                    </div>
                                    <input
                                        type="range" min="0" max="30" value={counts.aiVideo}
                                        onChange={(e) => setCounts({ ...counts, aiVideo: Number(e.target.value) })}
                                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col justify-center gap-6">
                                <div className="bg-black/40 border border-white/5 rounded-2xl p-6">
                                    <span className="text-gray-400 text-sm uppercase tracking-wider block mb-2">Monthly Revenue</span>
                                    <div className="text-4xl font-bold text-secondary">
                                        {new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(revenue)}
                                    </div>
                                </div>
                                <div className="bg-black/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="text-gray-400 text-sm uppercase tracking-wider block mb-2 relative z-10">Monthly Net Profit</span>
                                    <div className="text-4xl font-bold text-primary relative z-10">
                                        {new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(profit)}
                                    </div>
                                </div>
                                <div className="bg-black/40 border border-white/5 rounded-2xl p-6 flex items-center justify-between">
                                    <span className="text-gray-400 text-sm uppercase tracking-wider">Profit Margin</span>
                                    <div className="text-2xl font-bold text-white flex items-center gap-2">
                                        {margin}% <TrendingUp className="w-5 h-5 text-green-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesPricing;
