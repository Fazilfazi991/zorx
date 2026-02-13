import React, { useEffect, useRef, useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from 'chart.js';
import type { ScriptableContext } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { motion, useInView } from 'framer-motion';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

const RevenueProjection: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });
    const [chartData, setChartData] = useState<any>({
        labels: ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'],
        datasets: [],
    });

    useEffect(() => {
        if (isInView) {
            setChartData({
                labels: ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'],
                datasets: [
                    {
                        fill: true,
                        label: 'Projected Revenue (AED)',
                        data: [15000, 35000, 60000, 90000, 130000, 180000],
                        borderColor: 'rgb(16, 185, 129)',
                        backgroundColor: (context: ScriptableContext<'line'>) => {
                            const ctx = context.chart.ctx;
                            const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                            gradient.addColorStop(0, 'rgba(16, 185, 129, 0.5)');
                            gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
                            return gradient;
                        },
                        tension: 0.4,
                    },
                ],
            });
        }
    }, [isInView]);

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#fff',
                bodyColor: '#fff',
                displayColors: false,
                callbacks: {
                    label: function (context: any) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED' }).format(context.parsed.y);
                        }
                        return label;
                    }
                }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                },
                ticks: {
                    color: '#9ca3af',
                    callback: function (value: any) {
                        return value / 1000 + 'k';
                    }
                }
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: '#9ca3af',
                }
            }
        },
        animation: {
            duration: 2000,
            easing: 'easeOutQuart' as const,
        },
    };

    return (
        <section ref={ref} className="py-20 relative">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">6-Month Revenue Projection</h2>
                        <p className="text-gray-400 text-lg mb-8">
                            Conservative estimates show rapid scaling within the first half-year, driven by our aggressive marketing strategies.
                        </p>
                        <div className="space-y-6">
                            <div className="flex justify-between items-end border-b border-gray-800 pb-2">
                                <span className="text-gray-400">Month 1</span>
                                <span className="text-xl font-mono">15,000 AED</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-gray-800 pb-2">
                                <span className="text-gray-400">Month 6</span>
                                <span className="text-xl font-mono text-secondary">180,000 AED</span>
                            </div>
                            <div className="pt-4">
                                <div className="text-sm text-gray-500 uppercase tracking-widest mb-1">Growth Rate</div>
                                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">
                                    {isInView ? <Counter from={0} to={1100} /> : 0}%
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm"
                    >
                        <Line options={options} data={chartData} />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const Counter = ({ from, to }: { from: number; to: number }) => {
    const [count, setCount] = useState(from);

    useEffect(() => {
        let startTimestamp: number | null = null;
        const duration = 2000;

        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * (to - from) + from));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [from, to]);

    return <span>{count}</span>;
}

export default RevenueProjection;
