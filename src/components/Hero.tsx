import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section className="min-h-[90vh] flex flex-col justify-center items-center text-center relative">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-6"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
                    <TrendingUp size={16} />
                    <span>High Growth Opportunity</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                    <span className="block">Partnership</span>
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Opportunity</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10">
                    Join us in revolutionizing the digital landscape.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="relative group cursor-default"
            >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative px-8 py-6 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col items-center gap-2">
                    <span className="text-gray-400 uppercase tracking-widest text-xs font-semibold">Investment</span>
                    <div className="text-4xl md:text-5xl font-bold text-white flex items-baseline gap-2">
                        50,000 <span className="text-2xl text-primary">AED</span>
                    </div>
                    <div className="w-full h-px bg-white/10 my-2"></div>
                    <div className="text-secondary font-semibold flex items-center gap-2">
                        For 20% Equity
                    </div>
                </div>
            </motion.div>

            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 px-8 py-4 bg-secondary text-background font-bold rounded-full flex items-center gap-2 hover:bg-secondary/90 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
            >
                View Proposal <ChevronRight size={20} />
            </motion.button>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-500"
            >
                <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
            </motion.div>
        </section>
    );
};

export default Hero;
