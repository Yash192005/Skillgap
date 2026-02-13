import React from 'react';
import { useTheme } from '../context/ThemeContext';

const BackgroundOrbs = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <div className="mesh-background">
            <div
                className={`orb w-[500px] h-[500px] bg-electric-blue/${isDark ? '20' : '10'}`}
                style={{ top: '10%', left: '10%', animationDelay: '0s' }}
            />
            <div
                className={`orb w-[400px] h-[400px] bg-neon-cyan/${isDark ? '20' : '10'}`}
                style={{ bottom: '20%', right: '15%', animationDelay: '-5s' }}
            />
            <div
                className={`orb w-[300px] h-[300px] bg-purple-500/${isDark ? '10' : '5'}`}
                style={{ top: '40%', right: '30%', animationDelay: '-10s' }}
            />
        </div>
    );
};

export default BackgroundOrbs;
