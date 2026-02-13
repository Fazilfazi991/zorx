import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="min-h-screen bg-background text-white overflow-hidden selection:bg-primary selection:text-white">
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
                style={{ scaleX }}
            />

            {/* Background gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] opacity-100" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] opacity-100" />
            </div>

            <main className="relative z-10 container mx-auto px-4 py-8 md:py-12 flex flex-col gap-24 md:gap-32">
                {children}
            </main>

            <footer className="relative z-10 py-8 text-center text-gray-400 text-sm">
                <p>&copy; {new Date().getFullYear()} Investment Proposal. Confidential.</p>
            </footer>
        </div>
    );
};

export default MainLayout;
