import React from 'react';
import { motion } from 'framer-motion';

const data = [
    { month: 'Month 1', revenue: 15000, costs: 12000, profit: 3000 },
    { month: 'Month 2', revenue: 35000, costs: 15000, profit: 20000 },
    { month: 'Month 3', revenue: 60000, costs: 18000, profit: 42000 },
    { month: 'Month 4', revenue: 90000, costs: 22000, profit: 68000 },
    { month: 'Month 5', revenue: 130000, costs: 28000, profit: 102000 },
    { month: 'Month 6', revenue: 180000, costs: 35000, profit: 145000 },
];

const ProfitabilityAnalysis: React.FC = () => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <section className="py-20 bg-black/40 relative">
            <div className="container mx-auto px-4 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Profitability Analysis</h2>
                    <p className="text-gray-400">Clear path to significant returns within the first 6 months.</p>
                </motion.div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-800 text-gray-400 text-sm uppercase tracking-wider">
                                <th className="py-4 px-6">Period</th>
                                <th className="py-4 px-6">Revenue</th>
                                <th className="py-4 px-6">Operational Costs</th>
                                <th className="py-4 px-6 text-right">Net Profit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, index) => (
                                <motion.tr
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    className="border-b border-gray-800/50 hover:bg-white/5 transition-colors"
                                >
                                    <td className="py-4 px-6 font-medium text-white">{row.month}</td>
                                    <td className="py-4 px-6 text-secondary">{formatCurrency(row.revenue)}</td>
                                    <td className="py-4 px-6 text-accent">{formatCurrency(row.costs)}</td>
                                    <td className="py-4 px-6 text-right font-bold text-wbite relative">
                                        <span className="relative z-10 text-shadow-glow text-primary">{formatCurrency(row.profit)}</span>
                                        {index === data.length - 1 && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                whileInView={{ scale: 1 }}
                                                className="absolute inset-0 bg-primary/10 blur-xl rounded-full z-0"
                                            />
                                        )}
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="bg-white/5 font-bold">
                                <td className="py-4 px-6 text-white">Total</td>
                                <td className="py-4 px-6 text-secondary">{formatCurrency(data.reduce((acc, row) => acc + row.revenue, 0))}</td>
                                <td className="py-4 px-6 text-accent">{formatCurrency(data.reduce((acc, row) => acc + row.costs, 0))}</td>
                                <td className="py-4 px-6 text-right text-3xl text-primary glow-text">
                                    {formatCurrency(data.reduce((acc, row) => acc + row.profit, 0))}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default ProfitabilityAnalysis;
