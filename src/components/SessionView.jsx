import React, { useState, useEffect } from 'react';
import { sessionsRepo, gamesRepo, db } from '../db';
import { Play, History, Calendar, MapPin, Plus } from 'lucide-react';

const SessionView = ({ onStartGame }) => {
    const [activeSession, setActiveSession] = useState(null);
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        loadSessions();
    }, []);

    const loadSessions = async () => {
        const data = await sessionsRepo.getAll();
        setSessions(data);
        // For simplicity, let's say the last session is active if it's from today
        if (data.length > 0) {
            const last = data[0];
            const today = new Date().toISOString().split('T')[0];
            if (last.date.startsWith(today)) {
                const games = await gamesRepo.getBySession(last.id);
                setActiveSession({ ...last, games });
            }
        }
    };

    const startNewSession = async () => {
        const id = await sessionsRepo.add({
            location: 'Local Lanes',
            oilPattern: 'House'
        });
        loadSessions();
    };

    if (!activeSession) {
        return (
            <div className="session-setup">
                <div className="card neon-border" style={{ textAlign: 'center', padding: '3rem' }}>
                    <Play size={48} color="var(--neon-green)" style={{ marginBottom: '1rem' }} />
                    <h2>Ready to Bowl?</h2>
                    <p style={{ color: 'var(--text-dim)', marginBottom: '2rem' }}>Start a new session to track your games and series total.</p>
                    <button className="primary" onClick={startNewSession} style={{ width: '100%' }}>
                        Start New Session
                    </button>
                </div>

                <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Recent History</h3>
                {sessions.map(s => (
                    <div key={s.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                                <Calendar size={14} color="var(--neon-blue)" /> {new Date(s.date).toLocaleDateString()}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                                <MapPin size={12} /> {s.location}
                            </div>
                        </div>
                        <button style={{ background: 'var(--glass)', color: 'white', fontSize: '0.8rem' }}>View</button>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="active-session">
            <div className="card neon-border" style={{ borderLeft: '4px solid var(--neon-green)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h2 className="neon-text" style={{ color: 'var(--neon-green)' }}>Active Session</h2>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{activeSession.location} | {activeSession.oilPattern}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>SERIES TOTAL</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                            {activeSession.games.reduce((acc, g) => acc + (g.totalScore || 0), 0)}
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '2rem 0 1rem' }}>
                <h3>Games in Series</h3>
                <button className="primary" style={{ padding: '0.5rem 1rem' }} onClick={() => onStartGame(activeSession.id)}>
                    <Plus size={18} /> New Game
                </button>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {activeSession.games.map((game, i) => (
                    <div key={game.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--neon-blue)', color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                {i + 1}
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{game.totalScore}</div>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                            {new Date(game.date || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                ))}
                {activeSession.games.length === 0 && (
                    <p style={{ textAlign: 'center', color: 'var(--text-dim)', padding: '2rem' }}>No games recorded yet in this session.</p>
                )}
            </div>
        </div>
    );
};

export default SessionView;
