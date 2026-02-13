import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileUp, Trophy, GraduationCap, Settings, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const SidebarLink = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `
      flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300
      ${isActive
                ? 'bg-electric-blue/20 text-electric-blue dark:text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-white/10 dark:hover:bg-white/5'}
    `}
    >
        <Icon size={22} />
        <span className="font-medium">{label}</span>
    </NavLink>
);

const Sidebar = () => {
    return (
        <motion.aside
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="fixed left-6 top-6 bottom-6 w-64 glass rounded-3xl p-6 flex flex-col gap-8 z-50 hidden lg:flex"
        >
            <div className="flex items-center gap-3 px-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-blue to-neon-cyan flex items-center justify-center">
                    <GraduationCap className="text-white" size={24} />
                </div>
                <span className="text-2xl font-bold text-gradient">SkillGap</span>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                <SidebarLink to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                <SidebarLink to="/analyze" icon={FileUp} label="Analyze" />
                <SidebarLink to="/report" icon={Trophy} label="Report" />
                <SidebarLink to="/roadmap" icon={GraduationCap} label="Roadmap" />
            </nav>

            <div className="flex flex-col gap-2 pt-6 border-t border-white/10">
                <SidebarLink to="/settings" icon={Settings} label="Settings" />
                <button className="flex items-center gap-4 px-4 py-3 rounded-2xl text-white/60 hover:text-red-400 hover:bg-red-400/10 transition-all duration-300">
                    <LogOut size={22} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
