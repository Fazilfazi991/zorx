import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, ArrowRight } from 'lucide-react';

const FinalCTA: React.FC = () => {
    return (
        <section className="py-32 relative overflow-hidden bg-black">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">
                        Ready to Scale?
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
                        This opportunity is time-sensitive. Secure your 20% equity stake and let's start driving revenue this week.
                    </p>

                    <motion.a
                        href="mailto:contact@agency.com"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-3 px-10 py-5 bg-secondary text-black text-xl font-bold rounded-full shadow-[0_0_50px_rgba(16,185,129,0.4)] hover:shadow-[0_0_80px_rgba(16,185,129,0.6)] transition-all"
                    >
                        Let's Start This Week <ArrowRight size={24} />
                    </motion.a>

                    <div className="mt-16 flex flex-col md:flex-row justify-center items-center gap-8 text-gray-400">
                        <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full border border-white/5 hover:bg-white/10 transition-colors">
                            <Mail size={20} className="text-primary" />
                            <span>contact@agency.com</span>
                        </div>
                        <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full border border-white/5 hover:bg-white/10 transition-colors">
                            <Phone size={20} className="text-primary" />
                            <span>+971 50 123 4567</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FinalCTA;
