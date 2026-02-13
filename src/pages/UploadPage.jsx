import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle2, Loader2, History, Info } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useSkills } from '../context/SkillContext';

const UploadPage = () => {
    const navigate = useNavigate();
    const { startScan, isScanning } = useSkills();
    const [file, setFile] = useState(null);
    const [jobDesc, setJobDesc] = useState('');
    const [showHistory, setShowHistory] = useState(false);

    const sampleJD = "We are looking for a Senior Frontend Engineer with 5+ years of experience in React, TypeScript, and Node.js. Experience with AWS and Docker is a plus. You will be responsible for building scalable web applications and mentoring junior developers.";

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const onAnalyze = () => {
        if (!file || !jobDesc) return;
        startScan(file, jobDesc);
        setTimeout(() => {
            navigate('/report');
        }, 3500);
    };

    return (
        <div className="max-w-4xl mx-auto pt-8 flex flex-col gap-8 pb-20">
            <header className="text-center">
                <h2 className="text-4xl font-bold mb-4">Analyze Your Fit</h2>
                <p className="text-white/60">Upload your latest resume and the target job description to reveal your gaps.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Resume Upload */}
                <div className="flex flex-col gap-4">
                    <label className="text-sm font-bold uppercase tracking-widest text-white/40 px-2">1. Your Resume</label>
                    <GlassCard className={`h-64 border-2 border-dashed transition-all duration-300 ${file ? 'border-green-500/50 bg-green-500/5' : 'border-white/10 hover:border-neon-cyan/50'}`}>
                        <input
                            type="file"
                            id="resume-upload"
                            className="hidden"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                        />
                        <label
                            htmlFor="resume-upload"
                            className="w-full h-full flex flex-col items-center justify-center cursor-pointer gap-4 group"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${file ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-white/40 group-hover:text-neon-cyan group-hover:scale-110'}`}>
                                {file ? <CheckCircle2 size={32} /> : <Upload size={32} />}
                            </div>
                            <div className="text-center">
                                <p className="font-bold">{file ? file.name : 'Click to Upload Resume'}</p>
                                <p className="text-xs text-white/40 mt-1">PDF, DOCX up to 10MB</p>
                            </div>
                            {file && (
                                <button
                                    onClick={(e) => { e.preventDefault(); setFile(null); }}
                                    className="mt-2 text-xs text-red-400 hover:text-red-300 underline"
                                >
                                    Remove file
                                </button>
                            )}
                        </label>
                    </GlassCard>
                </div>

                {/* Job Description */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between px-2">
                        <label className="text-sm font-bold uppercase tracking-widest text-white/40">2. Job Description</label>
                        <div className="relative">
                            <button
                                onMouseEnter={() => setShowHistory(true)}
                                onMouseLeave={() => setShowHistory(false)}
                                className="text-white/40 hover:text-neon-cyan transition-colors"
                            >
                                <History size={18} />
                            </button>
                            <AnimatePresence>
                                {showHistory && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 top-full mt-2 w-48 glass p-3 rounded-xl text-xs z-20 border-white/10"
                                    >
                                        <p className="font-bold mb-2 opacity-60">Recent Scans</p>
                                        <div className="flex flex-col gap-2">
                                            <p className="hover:text-neon-cyan cursor-pointer">Senior Frontend @ Google</p>
                                            <p className="hover:text-neon-cyan cursor-pointer">React Dev @ Airbnb</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    <GlassCard className="h-64 p-0 overflow-hidden border border-white/10 focus-within:border-neon-cyan/50 transition-all relative">
                        <textarea
                            className="w-full h-full bg-transparent p-6 outline-none resize-none text-white/80 placeholder:text-white/20"
                            placeholder="Paste the full job description here..."
                            value={jobDesc}
                            onChange={(e) => setJobDesc(e.target.value)}
                        />
                        <button
                            onClick={() => setJobDesc(sampleJD)}
                            className="absolute bottom-4 right-4 text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-neon-cyan transition-colors py-1 px-2 rounded-lg bg-white/5"
                        >
                            Try with sample Job Description
                        </button>
                    </GlassCard>
                </div>
            </div>

            <div className="flex justify-center mt-4">
                <button
                    onClick={onAnalyze}
                    disabled={!file || !jobDesc || isScanning}
                    className={`
            px-12 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 transition-all
            ${!file || !jobDesc
                            ? 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5'
                            : 'bg-gradient-to-r from-electric-blue to-neon-cyan text-white shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-105 active:scale-95'}
          `}
                >
                    {isScanning ? (
                        <>
                            <Loader2 className="animate-spin" size={24} />
                            <span>Analyzing Match...</span>
                        </>
                    ) : (
                        <>
                            <FileText size={24} />
                            <span>Analyze Match</span>
                        </>
                    )}
                </button>
            </div>

            {/* Scanning Overlay */}
            <AnimatePresence>
                {isScanning && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-xl flex flex-col items-center justify-center p-6"
                    >
                        <div className="relative w-80 h-96 glass rounded-3xl overflow-hidden flex flex-col items-center justify-center gap-8 border-neon-cyan/30">
                            <div className="absolute top-0 left-0 w-full h-1 bg-neon-cyan/50 animate-scan shadow-[0_0_20px_#06b6d4]" />

                            <div className="relative">
                                <div className="w-24 h-24 rounded-full border-4 border-neon-cyan/20 border-t-neon-cyan animate-spin" />
                                <div className="absolute inset-0 flex items-center justify-center text-neon-cyan">
                                    <Upload size={32} className="animate-pulse" />
                                </div>
                            </div>

                            <div className="text-center space-y-2">
                                <h3 className="text-2xl font-bold text-gradient">System Scanning</h3>
                                <p className="text-white/60 text-sm max-w-[200px]">Extracting skills and comparing requirements...</p>
                            </div>

                            <div className="w-48 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 3 }}
                                    className="h-full bg-gradient-to-r from-electric-blue to-neon-cyan"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UploadPage;
