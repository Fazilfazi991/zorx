import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Zap, Users } from 'lucide-react';

const benefits = [
    {
        icon: <Users className="w-8 h-8 text-primary" />,
        title: "Expert Team",
        description: "Access to a seasoned team of digital marketing professionals."
    },
    {
        icon: <Zap className="w-8 h-8 text-secondary" />,
        title: "High Impact",
        description: "Strategies designed for maximum market penetration and growth."
    },
    {
        icon: <Award className="w-8 h-8 text-accent" />,
        title: "Proven Track Record",
        description: "Consistent delivery of ROI-focused campaigns."
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const ExecutiveSummary: React.FC = () => {
    return (
        <section className="py-20 relative">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-6"
                >
                    Executive Summary
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 text-lg"
                >
                    Seize the opportunity to partner with a high-growth digital marketing agency poised for exponential expansion.
                </motion.p>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid md:grid-cols-3 gap-8"
            >
                {benefits.map((benefit, index) => (
                    <motion.div
                        key={index}
                        variants={item}
                        whileHover={{ y: -10 }}
                        className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:border-primary/50 transition-colors"
                    >
                        <div className="mb-6 p-4 bg-white/5 rounded-full inline-block">
                            {benefit.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                        <p className="text-gray-400 mb-6">{benefit.description}</p>
                        <div className="flex items-center gap-2 text-secondary text-sm">
                            <CheckCircle2 size={16} />
                            <span>Verified Advantage</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default ExecutiveSummary;
