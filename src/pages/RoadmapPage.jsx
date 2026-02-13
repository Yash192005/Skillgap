import React from 'react';
import { motion } from 'framer-motion';
import { Play, BookOpen, ExternalLink, CheckCircle2, Clock, FileText } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useSkills } from '../context/SkillContext';

const RoadmapStep = ({ week, topic, index, type = 'video', duration = '6 Hours' }) => {
    const [isCompleted, setIsCompleted] = React.useState(false);

    return (
        <div className="relative pl-12 pb-12 last:pb-0">
            {/* Timeline Line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10" />

            {/* Timeline Node */}
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                className="absolute left-[9px] top-6 w-4 h-4 rounded-full bg-neon-cyan shadow-[0_0_15px_#06b6d4] z-10"
            />

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
            >
                <GlassCard
                    className={`flex flex-col md:flex-row md:items-center justify-between gap-6 hover-lift border transition-all duration-500 ${isCompleted ? 'border-green-500/50 bg-green-500/5 shadow-[0_0_30px_rgba(34,197,94,0.1)]' : 'border-white/10'}`}
                >
                    <div className="flex gap-6 items-start">
                        <div className="pt-1 flex flex-col items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex flex-col items-center justify-center text-neon-cyan">
                                <span className="text-[10px] uppercase font-bold">Wk</span>
                                <span className="text-xl font-bold">{week}</span>
                            </div>
                            <button
                                onClick={() => setIsCompleted(!isCompleted)}
                                className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all ${isCompleted ? 'bg-green-500 border-green-500 text-white' : 'border-white/20 hover:border-neon-cyan text-transparent'}`}
                            >
                                <CheckCircle2 size={14} />
                            </button>
                        </div>
                        <div>
                            <h3 className={`text-xl font-bold mb-2 transition-all ${isCompleted ? 'text-white/20 line-through' : 'text-white'}`}>
                                {topic}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-xs font-medium text-white/40 uppercase tracking-wider">
                                <span className="flex items-center gap-1.5"><BookOpen size={14} className="text-neon-cyan" /> 4 Modules</span>
                                <span className="flex items-center gap-1.5"><Clock size={14} className="text-electric-blue" /> {duration}</span>
                                <span className="flex items-center gap-1.5 text-purple-400">
                                    {type === 'video' ? <Play size={14} fill="currentColor" /> : <FileText size={14} />}
                                    {type === 'video' ? 'Video Course' : 'Technical Article'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button className={`flex-1 md:flex-none px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${isCompleted ? 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5' : 'bg-electric-blue/20 hover:bg-electric-blue/30 text-electric-blue border border-electric-blue/20'}`}>
                            <Play size={18} fill={isCompleted ? "none" : "currentColor"} />
                            <span>{isCompleted ? 'Done' : 'Start'}</span>
                        </button>
                        <button className="px-4 py-3 rounded-xl glass hover:bg-white/10 transition-all border border-white/10">
                            <ExternalLink size={18} />
                        </button>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
};

const RoadmapPage = () => {
    const { scanResult } = useSkills();

    const roadmapData = scanResult?.roadmap || [
        { week: 1, topic: 'Mastering TypeScript: From Basics to Advanced Types', duration: '6 Hours', type: 'video' },
        { week: 2, topic: 'Docker & Kubernetes: Containerization for Modern Apps', duration: '8 Hours', type: 'article' },
        { week: 3, topic: 'Advanced AWS: Cloud Architecture & Scaling', duration: '12 Hours', type: 'video' },
        { week: 4, topic: 'System Design: Building Scalable UI Architectures', duration: '10 Hours', type: 'video' }
    ];

    return (
        <div className="max-w-4xl mx-auto pt-8 pb-20">
            <header className="mb-12">
                <h2 className="text-4xl font-bold mb-4">Your Mastery Path</h2>
                <p className="text-white/60">We've generated a 4-week roadmap to bridge your skill gap for the Senior Frontend Engineer role.</p>

                <div className="mt-8 flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center text-green-400">
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <p className="font-bold">Progress: 0% Complete</p>
                        <div className="w-64 h-2 bg-white/5 rounded-full mt-1 overflow-hidden">
                            <div className="w-0 h-full bg-green-400" />
                        </div>
                    </div>
                </div>
            </header>

            <div className="mt-12">
                {roadmapData.map((step, i) => (
                    <RoadmapStep
                        key={i}
                        index={i}
                        week={step.week}
                        topic={step.topic}
                        duration={step.duration}
                        type={step.type}
                    />
                ))}
            </div>

            <div className="mt-12 text-center">
                <GlassCard className="bg-gradient-to-r from-neon-cyan/10 to-transparent">
                    <p className="font-medium text-white/80">Keep going! You're only 4 weeks away from reaching your target match score.</p>
                </GlassCard>
            </div>
        </div>
    );
};

export default RoadmapPage;
