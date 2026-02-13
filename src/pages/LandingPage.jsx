import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, GraduationCap } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-transparent overflow-hidden">
            <div className="relative z-10 text-center max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/20 text-neon-cyan text-sm font-medium mb-8"
                >
                    <Sparkles size={16} />
                    <span>AI-Powered Career Intelligence</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tight"
                >
                    Bridge Your <br />
                    <span className="text-gradient">Skill Gap.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto"
                >
                    Upload your resume and the job description. Our AI will analyze the gap and build your personalized learning roadmap in seconds.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col md:flex-row gap-6 justify-center items-center"
                >
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="group relative px-10 py-5 bg-gradient-to-r from-electric-blue to-neon-cyan rounded-2xl font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(59,130,246,0.5)] flex items-center gap-3 overflow-hidden"
                    >
                        <span className="relative z-10">Get Started</span>
                        <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={20} />
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </button>

                    <button className="px-10 py-5 rounded-2xl glass font-bold text-lg hover:bg-white/10 transition-all border border-white/10">
                        View Sample
                    </button>
                </motion.div>
            </div>

            {/* Hero Visual Elements */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 right-[10%] -translate-y-1/2 hidden xl:block w-[400px]"
            >
                <GlassCard className="aspect-square flex items-center justify-center p-12 bg-white/5 backdrop-blur-3xl border-white/20">
                    <div className="relative w-full h-full border-4 border-dashed border-neon-cyan/30 rounded-full flex items-center justify-center animate-spin-slow">
                        <div className="absolute inset-8 border-4 border-electric-blue/30 rounded-full flex items-center justify-center animate-reverse-spin">
                            <GraduationCap size={80} className="text-white/80" />
                        </div>
                    </div>
                    {/* Floating small cards */}
                    <motion.div
                        animate={{ x: [-10, 10, -10], y: [-10, 10, -10] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute -top-4 -left-4 glass p-4 rounded-2xl border-white/20"
                    >
                        <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                            <Sparkles size={16} />
                        </div>
                    </motion.div>
                    <motion.div
                        animate={{ x: [10, -10, 10], y: [10, -10, 10] }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="absolute -bottom-8 -right-8 glass p-4 rounded-2xl border-white/20"
                    >
                        <div className="text-2xl font-bold text-neon-cyan">68%</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-widest">Match Score</div>
                    </motion.div>
                </GlassCard>
            </motion.div>
        </div>
    );
};

export default LandingPage;
// Add spin slow to index.css if not present
