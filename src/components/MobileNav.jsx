import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileUp, Trophy, GraduationCap } from 'lucide-react';

const MobileNav = () => {
    return (
        <nav className="fixed bottom-6 left-6 right-6 h-16 glass rounded-2xl flex items-center justify-around px-2 z-50 lg:hidden">
            <NavLink
                to="/dashboard"
                className={({ isActive }) => `flex flex-col items-center p-2 rounded-xl transition-all ${isActive ? 'text-neon-cyan' : 'text-slate-500 dark:text-white/40'}`}
            >
                <LayoutDashboard size={20} />
                <span className="text-[10px] font-bold uppercase mt-1">Home</span>
            </NavLink>
            <NavLink
                to="/analyze"
                className={({ isActive }) => `flex flex-col items-center p-2 rounded-xl transition-all ${isActive ? 'text-neon-cyan' : 'text-slate-500 dark:text-white/40'}`}
            >
                <FileUp size={20} />
                <span className="text-[10px] font-bold uppercase mt-1">Scan</span>
            </NavLink>
            <NavLink
                to="/report"
                className={({ isActive }) => `flex flex-col items-center p-2 rounded-xl transition-all ${isActive ? 'text-neon-cyan' : 'text-slate-500 dark:text-white/40'}`}
            >
                <Trophy size={20} />
                <span className="text-[10px] font-bold uppercase mt-1">Score</span>
            </NavLink>
            <NavLink
                to="/roadmap"
                className={({ isActive }) => `flex flex-col items-center p-2 rounded-xl transition-all ${isActive ? 'text-neon-cyan' : 'text-slate-500 dark:text-white/40'}`}
            >
                <GraduationCap size={20} />
                <span className="text-[10px] font-bold uppercase mt-1">Path</span>
            </NavLink>
        </nav>
    );
};

export default MobileNav;
