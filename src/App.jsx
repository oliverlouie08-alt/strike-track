import React, { useState } from 'react';
import { Home, Activity, BarChart2, Zap } from 'lucide-react';
import { gamesRepo, framesRepo } from './db';
import ArsenalManager from './components/ArsenalManager';
import FrameEntry from './components/FrameEntry';
import Dashboard from './components/Dashboard';
import SessionView from './components/SessionView';
import { calculateTotalScore } from './scoring';

const Stats = () => <div className="card"><h2>Analytics</h2><p>Ball performance breakdown coming soon.</p></div>;

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [activeSessionId, setActiveSessionId] = useState(null);

    const handleStartGame = (sessionId) => {
        setActiveSessionId(sessionId);
        setActiveTab('entry');
    };

    const handleGameComplete = async (frames) => {
        const totalScore = calculateTotalScore(frames);
        const gameId = await gamesRepo.add({
            sessionId: activeSessionId || 1,
            totalScore,
            date: new Date().toISOString()
        });

        const framesWithId = frames.map(f => ({ ...f, gameId }));
        await framesRepo.bulkAdd(framesWithId);
        setActiveTab('session');
    };

    return (
        <div className="container" style={{ paddingBottom: '100px' }}>
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>StrikeTrack</h1>
            </header>

            <main>
                {activeTab === 'dashboard' && <Dashboard />}
                {activeTab === 'arsenal' && <ArsenalManager />}
                {activeTab === 'session' && <SessionView onStartGame={handleStartGame} />}
                {activeTab === 'entry' && <FrameEntry onGameComplete={handleGameComplete} />}
                {activeTab === 'stats' && <Stats />}
            </main>

            <nav style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'rgba(26, 26, 46, 1)',
                backdropFilter: 'blur(15px)',
                display: 'flex',
                justifyContent: 'space-around',
                padding: '1rem',
                borderTop: '1px solid var(--glass-border)',
                zIndex: 100
            }}>
                <button onClick={() => setActiveTab('dashboard')} style={{ background: 'none', border: 'none', color: activeTab === 'dashboard' ? 'var(--neon-blue)' : 'var(--text-dim)' }}>
                    <Home size={24} />
                </button>
                <button onClick={() => setActiveTab('arsenal')} style={{ background: 'none', border: 'none', color: activeTab === 'arsenal' ? 'var(--neon-purple)' : 'var(--text-dim)' }}>
                    <Activity size={24} />
                </button>
                <button onClick={() => setActiveTab('session')} style={{ background: 'none', border: 'none', color: (activeTab === 'session' || activeTab === 'entry') ? 'var(--neon-green)' : 'var(--text-dim)' }}>
                    <Zap size={32} style={{ filter: (activeTab === 'session' || activeTab === 'entry') ? 'drop-shadow(0 0 8px var(--neon-green))' : 'none' }} />
                </button>
                <button onClick={() => setActiveTab('stats')} style={{ background: 'none', border: 'none', color: activeTab === 'stats' ? 'var(--neon-pink)' : 'var(--text-dim)' }}>
                    <BarChart2 size={24} />
                </button>
            </nav>
        </div>
    );
}

export default App;
