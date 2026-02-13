import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { CheckCircle2, AlertCircle, ArrowRight, Download } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useSkills } from '../context/SkillContext';

const SkillPill = ({ skill, type }) => (
    <motion.div
        whileHover={{ scale: 1.05 }}
        className={`
      px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 border
      ${type === 'matched'
                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                : 'bg-red-500/10 text-red-400 border-red-500/20 animate-pulse-glow'}
    `}
    >
        {type === 'matched' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
        {skill}
    </motion.div>
);

const ReportPage = () => {
    const { scanResult } = useSkills();

    // Handle case where user navigates directly to report
    const data = scanResult || {
        score: 68,
        matchedSkills: ['React', 'Node.js', 'Tailwind CSS', 'JavaScript'],
        missingSkills: ['Docker', 'AWS', 'TypeScript', 'GraphQL'],
        radarData: [
            { subject: 'Frontend', A: 90, B: 110, fullMark: 150 },
            { subject: 'Backend', A: 70, B: 130, fullMark: 150 },
            { subject: 'DevOps', A: 40, B: 100, fullMark: 150 },
            { subject: 'Design', A: 85, B: 90, fullMark: 150 },
            { subject: 'Soft Skills', A: 120, B: 110, fullMark: 150 },
        ]
    };

    return (
        <div className="flex flex-col gap-8 pb-20">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-bold mb-2">Analysis Report</h2>
                    <p className="text-white/60">Senior Frontend Engineer @ Google Analysis</p>
                </div>
                <button className="px-6 py-3 rounded-2xl glass hover:bg-white/10 transition-all flex items-center gap-2 border border-white/10">
                    <Download size={18} />
                    <span>Export PDF</span>
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Score Gauge */}
                <GlassCard hover={false} className="flex flex-col items-center justify-center py-12 relative overflow-hidden">
                    <div className="absolute top-4 right-4 animate-pulse">
                        <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                            Est. Salary: ₹8 - 12 LPA
                        </div>
                    </div>
                    <div className="relative w-48 h-48">
                        <svg className="w-full h-full -rotate-90">
                            <circle
                                cx="96"
                                cy="96"
                                r="88"
                                fill="transparent"
                                stroke="currentColor"
                                strokeWidth="12"
                                className="text-white/5"
                            />
                            <motion.circle
                                cx="96"
                                cy="96"
                                r="88"
                                fill="transparent"
                                stroke="url(#scoreGradient)"
                                strokeWidth="12"
                                strokeDasharray={553}
                                initial={{ strokeDashoffset: 553 }}
                                animate={{ strokeDashoffset: 553 - (553 * data.score) / 100 }}
                                transition={{ duration: 2, ease: "easeOut" }}
                                strokeLinecap="round"
                            />
                            <defs>
                                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#3b82f6" />
                                    <stop offset="100%" stopColor="#06b6d4" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-5xl font-black text-white">{data.score}%</span>
                            <span className="text-xs text-white/40 uppercase tracking-widest font-bold">Match</span>
                        </div>
                    </div>
                    <p className="text-white/60 text-center mt-8 max-w-[200px]">
                        You're a strong candidate, but have a few technical gaps.
                    </p>
                </GlassCard>

                {/* Radar Chart */}
                <GlassCard hover={false} className="lg:col-span-2 h-[450px] flex flex-col">
                    <h3 className="text-lg font-bold mb-4 opacity-60 uppercase tracking-wider text-xs">Skill Competency Map</h3>
                    <div className="w-full flex-grow">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                                <Radar
                                    name="Your Skills"
                                    dataKey="A"
                                    stroke="#3b82f6"
                                    fill="#3b82f6"
                                    fillOpacity={0.5}
                                />
                                <Radar
                                    name="Role Requirements"
                                    dataKey="B"
                                    stroke="#94a3b8"
                                    fill="#94a3b8"
                                    fillOpacity={0.2}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </div>

            {/* Skill Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <GlassCard hover={false} className="flex flex-col gap-6">
                    <div className="flex items-center gap-2 text-green-400">
                        <CheckCircle2 size={20} />
                        <h3 className="font-bold text-lg">Matched Skills</h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {data.matchedSkills.map((s, i) => (
                            <SkillPill key={i} skill={s} type="matched" />
                        ))}
                    </div>
                </GlassCard>

                <GlassCard hover={false} className="flex flex-col gap-6">
                    <div className="flex items-center gap-2 text-red-400">
                        <AlertCircle size={20} />
                        <h3 className="font-bold text-lg">Missing Skills</h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {data.missingSkills.map((s, i) => (
                            <SkillPill key={i} skill={s} type="missing" />
                        ))}
                    </div>
                </GlassCard>
            </div>

            <div className="flex justify-center pt-8">
                <button
                    className="px-10 py-5 bg-white/5 hover:bg-white/10 rounded-2xl font-bold flex items-center gap-3 transition-all border border-white/10"
                    onClick={() => window.location.href = '/roadmap'}
                >
                    <span>View Learning Roadmap</span>
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default ReportPage;
// Fixed radar data and gauge props
