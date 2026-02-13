import React from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import BackgroundOrbs from './BackgroundOrbs';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Layout = ({ children }) => {
    const location = useLocation();
    const isLandingPage = location.pathname === '/';

    return (
        <div className="min-h-screen text-white/90 selection:bg-neon-cyan/30">
            <BackgroundOrbs />

            {!isLandingPage && (
                <>
                    <Sidebar />
                    <MobileNav />
                    {/* Mobile Header */}
                    <header className="lg:hidden fixed top-0 left-0 right-0 h-20 px-6 flex items-center justify-between z-40 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-b border-white/10 dark:border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue to-neon-cyan flex items-center justify-center text-white">
                                <GraduationCap size={18} />
                            </div>
                            <span className="text-xl font-bold text-gradient">SkillGap</span>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden bg-white/10 dark:bg-white/5" />
                    </header>
                </>
            )}

            <main className={`transition-all duration-500 ${!isLandingPage ? 'lg:pl-80 pt-24 lg:pt-12 p-6 lg:p-12 pb-32 lg:pb-12' : ''}`}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="max-w-7xl mx-auto"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
};

export default Layout;
