import React, { createContext, useContext, useState } from 'react';

const SkillContext = createContext();

export const useSkills = () => useContext(SkillContext);

export const SkillProvider = ({ children }) => {
    const [scanResult, setScanResult] = useState(null);
    const [isScanning, setIsScanning] = useState(false);

    const startScan = (resume, jobDesc) => {
        setIsScanning(true);
        // Simulate API call
        setTimeout(() => {
            setScanResult({
                score: 68,
                matchedSkills: ['React', 'Node.js', 'Tailwind CSS', 'JavaScript'],
                missingSkills: ['Docker', 'AWS', 'TypeScript', 'GraphQL'],
                radarData: [
                    { subject: 'Frontend', A: 90, B: 110, fullMark: 150 },
                    { subject: 'Backend', A: 70, B: 130, fullMark: 150 },
                    { subject: 'DevOps', A: 40, B: 100, fullMark: 150 },
                    { subject: 'Design', A: 85, B: 90, fullMark: 150 },
                    { subject: 'Soft Skills', A: 120, B: 110, fullMark: 150 },
                ],
                roadmap: [
                    { week: 1, topic: 'TypeScript Fundamentals', resources: 'https://youtube.com/dummy1' },
                    { week: 2, topic: 'Docker & Containerization', resources: 'https://youtube.com/dummy2' },
                    { week: 3, topic: 'AWS Basics: EC2 & S3', resources: 'https://youtube.com/dummy3' },
                ]
            });
            setIsScanning(false);
        }, 3000);
    };

    return (
        <SkillContext.Provider value={{ scanResult, isScanning, startScan }}>
            {children}
        </SkillContext.Provider>
    );
};
