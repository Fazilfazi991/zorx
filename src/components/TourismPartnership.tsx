import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Briefcase, Users, Zap, MapPin, TrendingUp,
    CheckCircle2, XCircle, ShieldCheck
} from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const partnershipBenefits = [
    {
        id: 'marketing',
        title: "Complete Marketing Management",
        icon: Briefcase,
        color: "#3B82F6",
        description: "We handle all your digital marketing - social media, paid ads, content creation, SEO, email campaigns. You get a complete marketing team without the overhead."
    },
    {
        id: 'staff',
        title: "Staff & Operations Support",
        icon: Users,
        color: "#10B981",
        description: "We'll help train your staff on digital tools, customer service excellence, and modern booking systems. Your team becomes digitally savvy."
    },
    {
        id: 'resources',
        title: "Priority Access to Our Tools",
        icon: Zap,
        color: "#A855F7",
        description: "You get first access to our AI video production, graphic design, website updates, and analytics - faster than regular clients."
    },
    {
        id: 'onsite',
        title: "Office Collaboration",
        icon: MapPin,
        color: "#F97316",
        description: "We'll work from your office regularly for strategy sessions, team alignment, and hands-on collaboration. This is a true partnership, not just a service contract."
    },
    {
        id: 'revenue',
        title: "20% Profit Share Model",
        icon: TrendingUp,
        color: "#22C55E",
        description: "We take 20% of your tourism company's profits - meaning we only win when you win. Our success is directly tied to your bookings and revenue growth."
    }
];



const TourismPartnership: React.FC = () => {


    // Calculator State
    const [bookings, setBookings] = useState(20);
    const [avgValue, setAvgValue] = useState(3000);
    const revenue = bookings * avgValue;
    // Dynamic simplified cost model for the calculator (e.g., 60% of revenue + base)
    // Let's make costs dynamic for the slider to make sense: say 60% of revenue is fulfillment/direct costs
    const dynamicCosts = Math.round(revenue * 0.6);
    const netProfit = revenue - dynamicCosts;
    const yourShare = netProfit * 0.8;
    const ourShare = netProfit * 0.2;

    const chartData = {
        labels: ['Your Share (80%)', 'Our Share (20%)'],
        datasets: [
            {
                data: [yourShare, ourShare],
                backgroundColor: ['#10B981', '#0EA5E9'],
                borderColor: '#0A0A0A',
                borderWidth: 2,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { position: 'bottom' as const, labels: { color: '#fff' } },
            tooltip: {
                callbacks: {
                    label: function (context: any) {
                        return ` ${context.label}: ${new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(context.raw)}`;
                    }
                }
            }
        },
        cutout: '60%',
    };

    return (
        <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6 text-white"
                    >
                        Your Tourism Company: <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">A True Partnership</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-400"
                    >
                        We don't just provide services - we become your growth partner.
                    </motion.p>
                </div>

                {/* Two Column Layout: Features & Roadmap */}
                <div className="max-w-4xl mx-auto mb-24">
                    {/* What We Bring */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-8 flex items-center justify-center gap-3">
                            <span className="w-8 h-1 bg-primary rounded-full" />
                            What We Bring to Your Business
                            <span className="w-8 h-1 bg-primary rounded-full" />
                        </h3>
                        <div className="space-y-6">
                            {partnershipBenefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-primary/50 transition-colors group cursor-default"
                                >
                                    <div className="flex gap-5">
                                        <div className="shrink-0 p-3 rounded-xl bg-black/50 group-hover:bg-white/10 transition-colors" style={{ color: benefit.color }}>
                                            <benefit.icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{benefit.title}</h4>
                                            <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* COMPARISON & TRUST SECTION */}
                <div className="grid lg:grid-cols-2 gap-8 mb-24">
                    {/* Traditional vs Us */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-zinc-900/50 rounded-3xl p-8 border border-white/10"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Why This Structure Works</h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/10">
                                <span className="text-red-400 font-bold flex items-center gap-2"><XCircle size={18} /> Traditional Agency</span>
                                <span className="text-green-400 font-bold flex items-center gap-2"><CheckCircle2 size={18} /> Our Partnership</span>
                            </div>

                            {[
                                { bad: "Monthly retainer fees", good: "20% Profit Share (Win/Win)" },
                                { bad: "One of many clients", good: "Equity Partner Priority" },
                                { bad: "Generic strategies", good: "Tourism-Specific Growth" },
                                { bad: "Remote/Hands-off", good: "On-Site Collaboration" },
                                { bad: "You bear all risk", good: "Shared Risk & Reward" }
                            ].map((row, i) => (
                                <div key={i} className="grid grid-cols-2 gap-4 text-sm">
                                    <span className="text-gray-500">{row.bad}</span>
                                    <span className="text-white font-medium">{row.good}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Addressing Past Experience */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 border border-white/10 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <ShieldCheck size={100} className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Addressing Your Past Experience</h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            We understand you've been burned by agencies that promised the world and disappeared. Here is how we guarantee accountability:
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Complete Transparency: You have shared access to all ad accounts & banks.",
                                "Weekly Reports & On-Site Meetings: We don't hide behind emails.",
                                "Dubai-Based Team: We are here, local, and accountable.",
                                "Profit Share: We don't make money unless you make money."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    <span className="text-gray-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* INTERACTIVE CALCULATOR */}
                <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />

                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold text-white mb-4">Revenue & Profit Share Calculator</h3>
                        <p className="text-gray-400">See how the 20% profit share model works in practice.</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-10">
                            {/* Sliders */}
                            <div>
                                <div className="flex justify-between mb-4">
                                    <label className="text-gray-300 font-medium">Monthly Bookings</label>
                                    <span className="text-primary font-bold text-xl">{bookings}</span>
                                </div>
                                <input
                                    type="range" min="0" max="50" value={bookings}
                                    onChange={(e) => setBookings(parseInt(e.target.value))}
                                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                            </div>

                            <div>
                                <div className="flex justify-between mb-4">
                                    <label className="text-gray-300 font-medium">Avg. Booking Value (AED)</label>
                                    <span className="text-primary font-bold text-xl">{avgValue.toLocaleString()}</span>
                                </div>
                                <input
                                    type="range" min="1000" max="10000" step="500" value={avgValue}
                                    onChange={(e) => setAvgValue(parseInt(e.target.value))}
                                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                            </div>

                            <div className="p-6 bg-black/40 rounded-xl border border-white/5 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Monthly Revenue</span>
                                    <span className="text-white font-bold">{revenue.toLocaleString()} AED</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Est. Operating Costs (60%)</span>
                                    <span className="text-red-400">-{dynamicCosts.toLocaleString()} AED</span>
                                </div>
                                <div className="border-t border-white/10 pt-3 flex justify-between text-lg">
                                    <span className="text-gray-300">Net Profit</span>
                                    <span className="text-green-400 font-bold">{Math.max(0, netProfit).toLocaleString()} AED</span>
                                </div>
                            </div>
                        </div>

                        {/* Chart & Result */}
                        <div className="flex flex-col items-center">
                            <div className="w-64 h-64 relative mb-8">
                                {netProfit > 0 ? (
                                    <>
                                        <Doughnut data={chartData} options={chartOptions} />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                            <span className="text-gray-500 text-xs uppercase">Your Share</span>
                                            <span className="text-2xl font-bold text-white">80%</span>
                                        </div>
                                    </>
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-gray-700 rounded-full text-gray-500">
                                        Break Even / Loss
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4 w-full">
                                <div className="text-center p-4 bg-[#10B981]/10 rounded-xl border border-[#10B981]/20">
                                    <div className="text-gray-400 text-xs uppercase mb-1">Your Profit (80%)</div>
                                    <div className="text-2xl font-bold text-[#10B981]">{Math.max(0, yourShare).toLocaleString()} AED</div>
                                </div>
                                <div className="text-center p-4 bg-[#0EA5E9]/10 rounded-xl border border-[#0EA5E9]/20">
                                    <div className="text-gray-400 text-xs uppercase mb-1">Our Profit (20%)</div>
                                    <div className="text-2xl font-bold text-[#0EA5E9]">{Math.max(0, ourShare).toLocaleString()} AED</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FINAL Call to Action */}


            </div>
        </section>
    );
};

export default TourismPartnership;
