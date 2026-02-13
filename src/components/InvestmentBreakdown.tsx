import React, { useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Globe,
    MapPin,
    TrendingUp,
    Video,
    Settings,
    Camera,
    Briefcase,
    ChevronDown,
    CheckCircle2,
    Cpu,
    Target
} from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

interface InvestmentItem {
    name: string;
    amount: number;
    description: string;
    icon: string;
}

interface Category {
    id: string;
    title: string;
    total: number;
    percentage: number;
    color: string;
    items: InvestmentItem[];
}

const investmentAllocation: Record<string, Category> = {
    marketingPromotion: {
        id: 'marketingPromotion',
        title: "Marketing & Promotion",
        total: 25000,
        percentage: 50,
        color: "#0EA5E9",
        items: [
            {
                name: "Website Promotion",
                amount: 10000,
                description: "Ads targeting UAE, USA, Saudi markets",
                icon: "Globe"
            },
            {
                name: "Marketing Services (UAE)",
                amount: 5000,
                description: "Client acquisition campaigns in UAE",
                icon: "MapPin"
            },
            {
                name: "Marketing Services (USA)",
                amount: 5000,
                description: "Client acquisition campaigns in USA",
                icon: "TrendingUp"
            },
            {
                name: "AI Video Promotion",
                amount: 5000,
                description: "Promoting cutting-edge AI video services",
                icon: "Video"
            }
        ]
    },
    operationsInfrastructure: {
        id: 'operationsInfrastructure',
        title: "Operations & Infrastructure",
        total: 20000,
        percentage: 40,
        color: "#10B981",
        items: [
            {
                name: "Operational Costs",
                amount: 5000,
                description: "Software, subscriptions, office",
                icon: "Settings"
            },
            {
                name: "Media & Equipment",
                amount: 15000,
                description: "Cameras, editing tools, computers",
                icon: "Camera"
            }
        ]
    },
    clientAcquisition: {
        id: 'clientAcquisition',
        title: "Client Acquisition",
        total: 5000,
        percentage: 10,
        color: "#F97316",
        items: [
            {
                name: "Business Development",
                amount: 5000,
                description: "Networking, portfolio, sales materials",
                icon: "Briefcase"
            }
        ]
    }
};

const iconMap: Record<string, React.ReactNode> = {
    Globe: <Globe className="w-5 h-5" />,
    MapPin: <MapPin className="w-5 h-5" />,
    TrendingUp: <TrendingUp className="w-5 h-5" />,
    Video: <Video className="w-5 h-5" />,
    Settings: <Settings className="w-5 h-5" />,
    Camera: <Camera className="w-5 h-5" />,
    Briefcase: <Briefcase className="w-5 h-5" />,
    Cpu: <Cpu className="w-5 h-5" />,
    Target: <Target className="w-5 h-5" />,
};

const InvestmentBreakdown: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [expandedSection, setExpandedSection] = useState<string | null>(null);

    const categories = Object.values(investmentAllocation);

    const data = {
        labels: categories.map(c => c.title),
        datasets: [
            {
                data: categories.map(c => c.total),
                backgroundColor: categories.map(c => c.color),
                borderColor: '#0A0A0A',
                borderWidth: 2,
                hoverOffset: 20,
            },
        ],
    };

    const options = {
        responsive: true,
        cutout: '70%',
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(23, 23, 23, 0.95)',
                bodyColor: '#fff',
                titleColor: '#fff',
                bodyFont: { family: 'Inter', size: 14 },
                padding: 12,
                cornerRadius: 8,
                displayColors: true,
                callbacks: {
                    label: function (context: any) {
                        const value = context.raw;
                        const label = context.chart.data.labels[context.dataIndex];
                        return ` ${label}: ${new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(value)}`;
                    }
                }
            }
        },
        animation: {
            animateScale: true,
            animateRotate: true,
            duration: 1500,
            easing: 'easeOutQuart' as const,
        },
        onHover: (_: any, elements: any[]) => {
            if (elements.length > 0) {
                setActiveIndex(elements[0].index);
            } else {
                setActiveIndex(null);
            }
        },
        onClick: (_: any, elements: any[]) => {
            if (elements.length > 0) {
                const index = elements[0].index;
                const categoryId = categories[index].id;
                setExpandedSection(expandedSection === categoryId ? null : categoryId);
            }
        }
    };

    const toggleSection = (id: string) => {
        setExpandedSection(expandedSection === id ? null : id);
    };

    return (
        <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-green-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
                    {/* Left Column: Text & List */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                            Investment <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Allocation</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-xl">
                            Transparent breakdown of how the 50,000 AED capital will be utilized to drive maximum growth.
                        </p>

                        <div className="space-y-4">
                            {categories.map((category, index) => (
                                <motion.div
                                    key={category.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => toggleSection(category.id)}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onMouseLeave={() => setActiveIndex(null)}
                                    className={`group relative flex items-center justify-between p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${activeIndex === index
                                        ? 'bg-white/5 border-white/10 scale-[1.02]'
                                        : 'bg-transparent border-transparent hover:bg-white/5'
                                        }`}
                                >
                                    {/* Active Indicator */}
                                    {activeIndex === index && (
                                        <motion.div
                                            layoutId="activeIndicator"
                                            className="absolute left-0 w-1 h-8 rounded-full"
                                            style={{ backgroundColor: category.color }}
                                        />
                                    )}

                                    <div className="flex items-center gap-4 pl-2">
                                        <div
                                            className={`w-3 h-3 rounded-full shadow-[0_0_12px_currentColor] transition-transform duration-300 ${activeIndex === index ? 'scale-125' : ''}`}
                                            style={{ backgroundColor: category.color, color: category.color }}
                                        />
                                        <span className={`text-lg font-medium transition-colors ${activeIndex === index ? 'text-white' : 'text-gray-300'}`}>
                                            {category.title}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span
                                            className="text-xl font-bold"
                                            style={{ color: category.color }}
                                        >
                                            {category.percentage}%
                                        </span>
                                        <ChevronDown
                                            className={`text-gray-500 transition-transform duration-300 ${expandedSection === category.id ? 'rotate-180' : ''}`}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                        className="flex justify-center items-center lg:h-full min-h-[400px]"
                    >
                        <div className="w-full max-w-[400px] relative">
                            <Doughnut data={data} options={options} />

                            {/* Center Label */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                                <motion.div
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    className="flex flex-col items-center"
                                >
                                    <span className="text-gray-500 text-sm font-medium uppercase tracking-widest mb-1">Total</span>
                                    <span className="text-5xl font-bold text-white tracking-tight">50K</span>
                                    <span className="text-blue-400 text-sm font-bold mt-1">AED CAPITAL</span>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Detailed Breakdown Cards (Accordion Style) */}
                <div className="space-y-4">
                    <AnimatePresence mode="wait">
                        {expandedSection && (
                            <motion.div
                                key={expandedSection}
                                initial={{ opacity: 0, height: 0, y: -20 }}
                                animate={{ opacity: 1, height: 'auto', y: 0 }}
                                exit={{ opacity: 0, height: 0, y: -20 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="overflow-hidden"
                            >
                                <div className="bg-zinc-900/80 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
                                    {categories.map((category) => {
                                        if (category.id !== expandedSection) return null;
                                        return (
                                            <div key={category.id}>
                                                <div className="flex items-center gap-4 mb-8">
                                                    <div className="p-3 rounded-xl bg-white/5" style={{ color: category.color }}>
                                                        {category.items[0] && iconMap[category.items[0].icon]}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-2xl font-bold text-white">{category.title} Details</h3>
                                                        <p className="text-gray-400">Detailed allocation of the <span style={{ color: category.color, fontWeight: 'bold' }}>{new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(category.total)}</span> budget.</p>
                                                    </div>
                                                </div>

                                                <div className="grid md:grid-cols-2 gap-6">
                                                    {category.items.map((item, i) => (
                                                        <motion.div
                                                            key={i}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: i * 0.1 }}
                                                            className="bg-black/40 border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors group"
                                                        >
                                                            <div className="flex justify-between items-start mb-3">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="p-2 rounded-lg bg-white/5 text-gray-300 group-hover:text-white transition-colors">
                                                                        {iconMap[item.icon] || <CheckCircle2 className="w-5 h-5" />}
                                                                    </div>
                                                                    <span className="font-bold text-white">{item.name}</span>
                                                                </div>
                                                                <span className="font-mono text-sm font-medium" style={{ color: category.color }}>
                                                                    {new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(item.amount)}
                                                                </span>
                                                            </div>
                                                            <p className="text-sm text-gray-400 pl-[3.25rem]">{item.description}</p>

                                                            {/* Mini progress bar for item */}
                                                            <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${(item.amount / category.total) * 100}%` }}
                                                                    transition={{ duration: 1, delay: 0.2 }}
                                                                    className="h-full rounded-full"
                                                                    style={{ backgroundColor: category.color }}
                                                                />
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default InvestmentBreakdown;
