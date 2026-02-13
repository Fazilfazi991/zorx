import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const terms = [
    "20% Equity Stake in the Company",
    "50,000 AED Capital Injection",
    "Quarterly Dividend Distribution",
    "Monthly Performance Reporting",
    "Advisory Board Seat",
    "3-Year Buyback Option (3x Valuation)"
];

const PartnershipTerms: React.FC = () => {
    return (
        <section className="py-20 relative">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Partnership Terms</h2>
                    <p className="text-gray-400 text-lg">
                        Straightforward terms designed for a long-term, mutually beneficial relationship.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {terms.map((term, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4 p-6 bg-white/5 rounded-xl border border-white/5 hover:border-primary/50 transition-colors"
                        >
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                <Check size={16} strokeWidth={3} />
                            </div>
                            <span className="text-lg font-medium">{term}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnershipTerms;
