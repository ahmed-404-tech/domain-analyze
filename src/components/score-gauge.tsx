'use client';

import { motion } from 'framer-motion';

interface ScoreGaugeProps {
    score: number;
    size?: number;
    strokeWidth?: number;
    label?: string;
}

export function ScoreGauge({ score, size = 120, strokeWidth = 8, label = "Score" }: ScoreGaugeProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (score / 100) * circumference;

    const getColor = (s: number) => {
        if (s >= 80) return "#22c55e"; // Green
        if (s >= 50) return "#eab308"; // Yellow
        return "#ef4444"; // Red
    };

    return (
        <div className="relative flex flex-col items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="transform -rotate-90">
                {/* Background Circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    className="text-muted/20"
                />
                {/* Progress Circle */}
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={getColor(score)}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-bold">{score}</span>
                {label && <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>}
            </div>
        </div>
    );
}
