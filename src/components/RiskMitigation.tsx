import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

const RiskMitigation: React.FC = () => {
    const [scenario, setScenario] = useState<'optimistic' | 'conservative'>('optimistic');

    return (
        <section className="py-20 relative bg-zinc-900/50">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Risk Mitigation Strategy</h2>
                    <p className="text-gray-400 text-lg">
                        We've stress-tested our business model to ensure resilience in fluctuating markets.
                    </p>
                </div>

                <div className="flex justify-center mb-12">
                    <div className="bg-black/40 p-1 rounded-full border border-white/10 flex relative">
                        <motion.div
                            layoutId="toggle"
                            className="absolute top-1 bottom-1 w-[140px] bg-primary/20 rounded-full"
                            initial={false}
                            animate={{
                                x: scenario === 'optimistic' ? 0 : 140
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                        <button
                            onClick={() => setScenario('optimistic')}
                            className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-colors w-[140px] ${scenario === 'optimistic' ? 'text-primary' : 'text-gray-400'}`}
                        >
                            100% Performance
                        </button>
                        <button
                            onClick={() => setScenario('conservative')}
                            className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-colors w-[140px] ${scenario === 'conservative' ? 'text-white' : 'text-gray-400'}`}
                        >
                            70% Performance
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <motion.div
                        layout
                        className="p-8 bg-black/40 border border-white/10 rounded-2xl"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                                <ShieldCheck size={24} />
                            </div>
                            <h3 className="text-xl font-bold">Capital Preservation</h3>
                        </div>
                        <p className="text-gray-400 mb-6">
                            Our lean operational model ensures that even at reduced capacity, core capital remains protected.
                        </p>
                        <div className="flex justify-between items-center py-4 border-t border-white/5">
                            <span className="text-sm text-gray-500">Projected Return</span>
                            <motion.span
                                key={scenario}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`text-xl font-bold ${scenario === 'optimistic' ? 'text-secondary' : 'text-yellow-500'}`}
                            >
                                {scenario === 'optimistic' ? '150% ROI' : '110% ROI'}
                            </motion.span>
                        </div>
                    </motion.div>

                    <motion.div
                        layout
                        className="p-8 bg-black/40 border border-white/10 rounded-2xl"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-red-500/10 rounded-xl text-red-500">
                                <AlertTriangle size={24} />
                            </div>
                            <h3 className="text-xl font-bold">Downside Protection</h3>
                        </div>
                        <p className="text-gray-400 mb-6">
                            Contractual stop-loss mechanisms and diversified client portfolios minimize exposure to single-market volatility.
                        </p>
                        <div className="flex justify-between items-center py-4 border-t border-white/5">
                            <span className="text-sm text-gray-500">Net Profit Margin</span>
                            <motion.span
                                key={scenario}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`text-xl font-bold ${scenario === 'optimistic' ? 'text-secondary' : 'text-yellow-500'}`}
                            >
                                {scenario === 'optimistic' ? '45%' : '28%'}
                            </motion.span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default RiskMitigation;
