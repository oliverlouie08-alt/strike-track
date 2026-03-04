import React, { useState, useEffect } from 'react';
import { db, arsenalRepo } from '../db';
import { TrendingUp, Award, Target } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({ average: 0, bestBall: 'N/A', strikePer: 0 });

    useEffect(() => {
        calculateStats();
    }, []);

    const calculateStats = async () => {
        const frames = await db.frames.toArray();
        const arsenal = await arsenalRepo.getAll();

        if (frames.length === 0) return;

        // Total Average
        const games = await db.games.toArray();
        const avg = games.length > 0 ? (games.reduce((acc, g) => acc + (g.totalScore || 0), 0) / games.length).toFixed(1) : 0;

        // Best Ball Logic (Strike %)
        const ballStats = {};
        frames.forEach(f => {
            if (!ballStats[f.ballUsedId]) ballStats[f.ballUsedId] = { strikes: 0, total: 0 };
            ballStats[f.ballUsedId].total++;
            if (f.firstThrow === 10) ballStats[f.ballUsedId].strikes++;
        });

        let bestId = null;
        let maxRate = -1;

        Object.keys(ballStats).forEach(id => {
            const rate = ballStats[id].strikes / ballStats[id].total;
            if (rate > maxRate) {
                maxRate = rate;
                bestId = id;
            }
        });

        const bestBall = arsenal.find(b => b.id === Number(bestId))?.name || 'N/A';
        const strikePer = maxRate >= 0 ? (maxRate * 100).toFixed(1) : 0;

        setStats({ average: avg, bestBall, strikePer });
    };

    return (
        <div className="dashboard">
            <div className="card neon-border glow-pulse" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h3 style={{ color: 'var(--text-dim)', marginBottom: '0.5rem' }}>OVERALL AVERAGE</h3>
                <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'var(--neon-blue)' }}>{stats.average}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Award size={32} color="var(--neon-purple)" />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>BEST BALL</span>
                    <strong style={{ fontSize: '1.1rem' }}>{stats.bestBall}</strong>
                </div>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Target size={32} color="var(--neon-pink)" />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>STRIKE %</span>
                    <strong style={{ fontSize: '1.1rem' }}>{stats.strikePer}%</strong>
                </div>
            </div>

            <div className="card" style={{ marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <TrendingUp color="var(--neon-green)" />
                    <h3>Recent Performance</h3>
                </div>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                    Your strike rate has improved by 5% over the last 3 sessions. Keep keeping that ball in the pocket!
                </p>
            </div>
        </div>
    );
};

export default Dashboard;
