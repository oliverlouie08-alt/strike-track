import React, { useState, useEffect } from 'react';
import { arsenalRepo } from '../db';
import { Plus, Trash2, Archive, Activity } from 'lucide-react';

const ArsenalManager = () => {
    const [balls, setBalls] = useState([]);
    const [showAdd, setShowAdd] = useState(false);
    const [newBall, setNewBall] = useState({ name: '', brand: '', weight: '', coverstock: 'Solid' });

    useEffect(() => {
        loadBalls();
    }, []);

    const loadBalls = async () => {
        const data = await arsenalRepo.getAll();
        setBalls(data);
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newBall.name) return;
        await arsenalRepo.add(newBall);
        setNewBall({ name: '', brand: '', weight: '', coverstock: 'Solid' });
        setShowAdd(false);
        loadBalls();
    };

    const toggleRetired = async (ball) => {
        await arsenalRepo.update(ball.id, { retired: ball.retired ? 0 : 1 });
        loadBalls();
    };

    return (
        <div className="arsenal-manager">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="neon-text">My Arsenal</h2>
                <button className="primary" onClick={() => setShowAdd(!showAdd)}>
                    {showAdd ? 'Cancel' : <Plus size={20} />}
                </button>
            </div>

            {showAdd && (
                <form className="card neon-border" onSubmit={handleAdd} style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        <input
                            type="text" placeholder="Ball Name"
                            value={newBall.name}
                            onChange={(e) => setNewBall({ ...newBall, name: e.target.value })}
                            style={{ padding: '0.8rem', borderRadius: '8px', background: 'var(--bg-deep)', color: 'white', border: '1px solid var(--glass-border)' }}
                        />
                        <input
                            type="text" placeholder="Brand"
                            value={newBall.brand}
                            onChange={(e) => setNewBall({ ...newBall, brand: e.target.value })}
                            style={{ padding: '0.8rem', borderRadius: '8px', background: 'var(--bg-deep)', color: 'white', border: '1px solid var(--glass-border)' }}
                        />
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <input
                                type="text" placeholder="Weight"
                                value={newBall.weight}
                                onChange={(e) => setNewBall({ ...newBall, weight: e.target.value })}
                                style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', background: 'var(--bg-deep)', color: 'white', border: '1px solid var(--glass-border)' }}
                            />
                            <select
                                value={newBall.coverstock}
                                onChange={(e) => setNewBall({ ...newBall, coverstock: e.target.value })}
                                style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', background: 'var(--bg-deep)', color: 'white', border: '1px solid var(--glass-border)' }}
                            >
                                <option value="Solid">Solid</option>
                                <option value="Pearl">Pearl</option>
                                <option value="Hybrid">Hybrid</option>
                                <option value="Urethane">Urethane</option>
                            </select>
                        </div>
                        <button type="submit" className="primary">Add Ball</button>
                    </div>
                </form>
            )}

            <div className="ball-list" style={{ display: 'grid', gap: '1rem' }}>
                {balls.map(ball => (
                    <div key={ball.id} className="card" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        opacity: ball.retired ? 0.6 : 1,
                        borderLeft: `4px solid ${ball.retired ? 'var(--text-dim)' : 'var(--neon-purple)'}`
                    }}>
                        <div>
                            <h3 style={{ margin: 0 }}>{ball.name}</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                                {ball.brand} | {ball.weight}lbs | {ball.coverstock}
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => toggleRetired(ball)}
                                style={{ background: 'none', color: ball.retired ? 'var(--neon-green)' : 'var(--text-dim)' }}
                                title={ball.retired ? "Reactive" : "Retire"}
                            >
                                {ball.retired ? <Activity size={20} /> : <Archive size={20} />}
                            </button>
                            <button
                                onClick={async () => { await arsenalRepo.delete(ball.id); loadBalls(); }}
                                style={{ background: 'none', color: 'var(--neon-pink)' }}
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    </div>
                ))}
                {balls.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-dim)' }}>No balls in your arsenal yet.</p>}
            </div>
        </div>
    );
};

export default ArsenalManager;
