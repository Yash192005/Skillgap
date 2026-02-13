import { User, Bell, Lock, Shield, Palette, Globe, Sun, Moon, Link as LinkIcon, ExternalLink } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useTheme } from '../context/ThemeContext';

const SettingItem = ({ icon: Icon, label, description, checked, onClick }) => (
    <div
        onClick={onClick}
        className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group"
    >
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 group-hover:text-neon-cyan transition-colors">
                <Icon size={20} />
            </div>
            <div>
                <p className="font-bold">{label}</p>
                <p className="text-sm text-white/40">{description}</p>
            </div>
        </div>
        <div className={`w-12 h-6 rounded-full p-1 transition-colors ${checked ? 'bg-neon-cyan' : 'bg-white/10'}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
        </div>
    </div>
);

const SettingsPage = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="max-w-4xl mx-auto pt-8 pb-20 flex flex-col gap-12">
            <header>
                <h2 className="text-4xl font-bold mb-4">Settings</h2>
                <p className="text-white/60">Manage your account preferences and system configuration.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Profile Section */}
                <div className="flex flex-col gap-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 px-2 flex items-center gap-2">
                        <User size={16} /> Account Profile
                    </h3>
                    <GlassCard hover={false} className="flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-electric-blue to-neon-cyan p-1">
                                <div className="w-full h-full rounded-[20px] bg-slate-900 flex items-center justify-center overflow-hidden">
                                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div>
                                <p className="text-2xl font-bold">Alex Rivera</p>
                                <p className="text-white/40">alex.rivera@example.com</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 px-1">Professional Links</label>
                            <div className="relative group">
                                <LinkIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-cyan transition-colors" />
                                <input
                                    type="text"
                                    placeholder="LinkedIn or Portfolio URL"
                                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm outline-none focus:border-neon-cyan/50 transition-all placeholder:text-white/10"
                                    defaultValue="https://linkedin.com/in/alexrivera"
                                />
                            </div>
                        </div>

                        <button className="w-full py-3 rounded-xl glass hover:bg-white/10 border border-white/10 font-bold transition-all text-sm">
                            Edit Profile
                        </button>
                    </GlassCard>
                </div>

                {/* Security Section */}
                <div className="flex flex-col gap-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 px-2 flex items-center gap-2">
                        <Shield size={16} /> Privacy & Security
                    </h3>
                    <div className="flex flex-col gap-4">
                        <SettingItem
                            icon={Lock}
                            label="Two-Factor Auth"
                            description="Secure your account with 2FA"
                            checked={true}
                        />
                        <SettingItem
                            icon={Globe}
                            label="Public Profile"
                            description="Make your roadmap visible"
                            checked={false}
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 px-2 flex items-center gap-2">
                    <Palette size={16} /> Preferences
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SettingItem
                        icon={theme === 'dark' ? Moon : Sun}
                        label={theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                        description="Switch between dark and light themes"
                        checked={theme === 'dark'}
                        onClick={toggleTheme}
                    />
                    <SettingItem
                        icon={Palette}
                        label="Ultra-Blur Effects"
                        description="Maximum glassmorphism feel"
                        checked={true}
                    />
                </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex justify-end gap-4">
                <button className="px-8 py-4 rounded-2xl glass hover:bg-white/5 font-bold transition-all">Cancel</button>
                <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-electric-blue to-neon-cyan font-bold shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-105 active:scale-95 transition-all">Save Changes</button>
            </div>
        </div>
    );
};

export default SettingsPage;
