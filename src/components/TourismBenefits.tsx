import React from 'react';
import { motion } from 'framer-motion';
import { Plane, MapPin, Globe2, Camera } from 'lucide-react';

const milestones = [
    {
        icon: <Plane className="w-6 h-6" />,
        title: "Targeted Tourist Campaigns",
        description: "Geofenced ads targeting arrivals at DXB and major hotels."
    },
    {
        icon: <MapPin className="w-6 h-6" />,
        title: "Local SEO Dominance",
        description: "ensure your services appear first when tourists search 'near me'."
    },
    {
        icon: <Globe2 className="w-6 h-6" />,
        title: "Multi-lingual Content",
        description: "Engage visitors in English, Arabic, Russian, and Chinese."
    },
    {
        icon: <Camera className="w-6 h-6" />,
        title: "Visual Storytelling",
        description: "High-impact video content showcasing experiences."
    }
];

const TourismBenefits: React.FC = () => {
    return (
        <section className="py-20 relative">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Strategic Advantage for Tourism</h2>
                    <p className="text-gray-400 text-lg">
                        Capitalizing on Dubai's booming tourism sector with specialized digital strategies.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0 md:-translate-x-1/2" />

                    <div className="space-y-12">
                        {milestones.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6 }}
                                className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="flex-1 w-full md:w-auto pl-12 md:pl-0 md:text-right">
                                    {index % 2 === 0 && (
                                        <div className="md:pr-12">
                                            <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                                            <p className="text-gray-400">{item.description}</p>
                                        </div>
                                    )}
                                    {index % 2 !== 0 && <div className="hidden md:block" />}
                                </div>

                                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-black border border-primary z-10">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                </div>

                                <div className="flex-1 w-full md:w-auto pl-12 md:pl-0">
                                    {index % 2 !== 0 && (
                                        <div className="md:pl-12">
                                            <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                                            <p className="text-gray-400">{item.description}</p>
                                        </div>
                                    )}
                                    {index % 2 === 0 && <div className="hidden md:block" />}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TourismBenefits;
