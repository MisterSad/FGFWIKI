import React from 'react';
import { Flame, Star, Zap, Lightbulb } from 'lucide-react';
import {
    getDynamicDemandTier,
    getDynamicTimelineProgress
} from '../../../lib/evolutions';

// Visual Dynamic Demand Timeline Component (Frise de Demande Évolutive)
export default function DemandTimeline({ thread, allThreads = [], isCompact = false }) {
    const tier = getDynamicDemandTier(thread, allThreads);
    const progress = getDynamicTimelineProgress(thread, allThreads);

    const milestones = [
        { id: 'low', label: 'Emerging', icon: Lightbulb, color: '#64748b' },
        { id: 'moderate', label: 'Moderate', icon: Zap, color: '#06b6d4' },
        { id: 'high', label: 'High Priority', icon: Star, color: '#eab308' },
        { id: 'critical', label: 'Top Demand', icon: Flame, color: '#ef4444' },
    ];

    return (
        <div style={{ width: '100%', margin: isCompact ? '0.4rem 0' : '1.25rem 0' }}>
            {/* Timeline Progress Bar Track */}
            <div style={{
                position: 'relative',
                height: isCompact ? '6px' : '10px',
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '6px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.6)'
            }}>
                {/* Dynamic Gradient Fill */}
                <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #64748b 0%, #06b6d4 33%, #eab308 66%, #ef4444 100%)',
                    borderRadius: '6px',
                    boxShadow: `0 0 8px ${tier.glow}`,
                    transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }} />

                {/* Milestone Dividers */}
                {[25, 50, 75].map((pct, idx) => (
                    <div
                        key={idx}
                        style={{
                            position: 'absolute',
                            left: `${pct}%`,
                            top: '-2px',
                            bottom: '-2px',
                            width: '2px',
                            background: progress >= pct ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.15)',
                            zIndex: 2,
                            borderRadius: '1px'
                        }}
                    />
                ))}

                {/* Dynamic Cursor Indicator */}
                <div style={{
                    position: 'absolute',
                    left: `${progress}%`,
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: isCompact ? '12px' : '16px',
                    height: isCompact ? '12px' : '16px',
                    background: '#fff',
                    borderRadius: '50%',
                    border: `2px solid ${tier.color}`,
                    boxShadow: `0 0 10px ${tier.color}`,
                    zIndex: 3,
                    transition: 'left 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }} />
            </div>

            {/* Evolutive Scale Labels */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                marginTop: '0.35rem',
                fontSize: isCompact ? '0.65rem' : '0.74rem',
                color: 'var(--text-dim)',
                textAlign: 'center',
                fontFamily: 'var(--font-mono)'
            }}>
                {milestones.map((m) => {
                    const isActive = tier.id === m.id;
                    const IconComponent = m.icon;
                    return (
                        <div
                            key={m.id}
                            style={{
                                color: isActive ? m.color : 'var(--text-dim)',
                                fontWeight: isActive ? 'bold' : 'normal',
                                opacity: isActive ? 1 : 0.65,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '3px'
                            }}
                        >
                            <IconComponent size={isCompact ? 10 : 12} />
                            <span>{m.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
