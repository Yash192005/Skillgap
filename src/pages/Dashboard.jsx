import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, BookOpen, Target, Clock, TrendingUp, Flame, ArrowUpRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const StatCard = ({ icon: Icon, label, value, color }) => (
    <GlassCard className="flex flex-col gap-4">
        <div className={`w-12 h-12 rounded-2xl bg-${color}-500/20 flex items-center justify-center text-${color}-400`}>
            <Icon size={24} />
        </div>
        <div>
            <p className="text-white/40 text-sm font-medium uppercase tracking-wider">{label}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
        </div>
    </GlassCard>
);

const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-12 pt-8 lg:pt-0">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-4 mb-2">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-bold"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                <Flame size={16} fill="currentColor" />
                            </motion.div>
                            <span>12 Day Streak</span>
                        </motion.div>
                    </div>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-4xl md:text-5xl font-bold"
                    >
                        Welcome back, <span className="text-gradient">Alex</span>
                    </motion.h2>
                    <p className="text-white/60 text-lg mt-2">Here's your career progress at a glance.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={Target} label="Current Match Score" value="68%" color="blue" />
                <StatCard icon={BookOpen} label="Skills Learned" value="12" color="cyan" />
                <StatCard icon={TrendingUp} label="Active Courses" value="3" color="purple" />
            </div>

            <div className="flex flex-col gap-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 px-2 flex items-center gap-2">
                    <TrendingUp size={16} /> Trending Market Roles
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { role: 'Full Stack Dev', demand: '+15%', color: 'blue' },
                        { role: 'AI Engineer', demand: '+30%', color: 'purple' },
                        { role: 'Cloud Architect', demand: '+22%', color: 'cyan' }
                    ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
                            <span className="font-bold">{item.role}</span>
                            <div className="flex items-center gap-2 text-green-400 font-bold">
                                <ArrowUpRight size={16} />
                                <span>{item.demand}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlassCard hover={false} className="flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold">Recent Scans</h3>
                        <button className="text-neon-cyan hover:underline text-sm font-medium">View All</button>
                    </div>
                    <div className="flex flex-col gap-4">
                        {[
                            { role: 'Senior Frontend Engineer', company: 'Google', date: '2 days ago', score: 68 },
                            { role: 'Product Designer', company: 'Figma', date: '5 days ago', score: 42 },
                            { role: 'React Developer', company: 'Airbnb', date: '1 week ago', score: 85 }
                        ].map((scan, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer border border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold">{scan.role}</p>
                                        <p className="text-sm text-white/40">{scan.company} • {scan.date}</p>
                                    </div>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold ${scan.score > 70 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                    {scan.score}% Match
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                <GlassCard hover={false} className="bg-gradient-to-br from-electric-blue/10 to-transparent">
                    <div className="flex flex-col h-full gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-electric-blue/20 flex items-center justify-center text-electric-blue">
                                <Trophy size={24} />
                            </div>
                            <h3 className="text-xl font-bold">Quick Analysis</h3>
                        </div>
                        <p className="text-white/60">Ready to check your fit for a new role? Our AI is waiting to analyze your latest CV.</p>
                        <div className="mt-auto">
                            <button
                                className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-bold transition-all border border-white/10 flex items-center justify-center gap-2"
                                onClick={() => navigate('/analyze')}
                            >
                                Start New Scan
                            </button>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Dashboard;
