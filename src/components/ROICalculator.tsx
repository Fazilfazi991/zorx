import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign } from 'lucide-react';

const ROICalculator: React.FC = () => {
    const [profitability, setProfitability] = useState<number>(100); // Percentage
    const investment = 50000;
    const [estimatedReturn, setEstimatedReturn] = useState<number>(0);

    useEffect(() => {
        // Logic: Base return + (Investment * Profitability Multiplier)
        // Simplified logic for demo
        const multiplier = 1 + (profitability / 100);
        setEstimatedReturn(investment * multiplier * 2); // 2x multiplier for 1 year
    }, [profitability]);

    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">ROI Calculator</h2>
                    <p className="text-gray-400 text-lg">
                        Visualize your potential returns based on our performance metrics.
                    </p>
                </div>

                <div className="bg-zinc-900/80 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <label className="block text-gray-400 text-sm uppercase font-semibold tracking-wider mb-4">
                                Projected Performance
                            </label>
                            <div className="flex justify-between text-sm text-gray-500 mb-2">
                                <span>Conservative</span>
                                <span>Aggressive</span>
                            </div>
                            <input
                                type="range"
                                min="50"
                                max="150"
                                value={profitability}
                                onChange={(e) => setProfitability(Number(e.target.value))}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                            <div className="mt-8 p-6 bg-white/5 rounded-xl border border-white/5">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-primary/20 rounded-lg text-primary">
                                        <TrendingUp size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">Market Growth</h4>
                                        <p className="text-sm text-gray-400">Based on current digital trends</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    Even with conservative estimates, the digital market in UAE is projected to grow by 25% this year, ensuring a baseline of profitability.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center items-center text-center p-8 bg-black/40 rounded-2xl border border-white/5">
                            <span className="text-gray-400 text-sm uppercase tracking-wider mb-2">Your 50,000 AED becomes</span>
                            <motion.div
                                key={estimatedReturn}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary mb-4"
                            >
                                {new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(estimatedReturn)}
                            </motion.div>

                            <div className="flex items-center gap-2 text-secondary font-medium bg-secondary/10 px-4 py-2 rounded-full">
                                <DollarSign size={16} />
                                <span>{(estimatedReturn / investment * 100 - 100).toFixed(0)}% ROI</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ROICalculator;
