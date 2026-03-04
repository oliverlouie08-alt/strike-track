import React from 'react';
import { calculateFrameScores } from '../scoring';

const ScoreCard = ({ frames, currentFrame }) => {
    const cumulativeScores = calculateFrameScores(frames);

    const renderFrame = (i) => {
        const frame = frames[i] || {};
        const t1 = frame.firstThrow;
        const t2 = frame.secondThrow;
        const t3 = frame.thirdThrow;
        const is10th = i === 9;

        const displayT1 = t1 === 10 ? 'X' : (t1 === 0 ? '-' : t1);
        const displayT2 = (t1 + t2 === 10 && t1 !== 10) ? '/' : (t2 === 10 ? 'X' : (t2 === 0 ? '-' : t2));
        const displayT3 = t3 === 10 ? 'X' : (t2 + t3 === 10 && t2 !== 10 && !is10th) ? '/' : (t3 === 0 ? '-' : t3);

        return (
            <div key={i} className={`score-frame ${currentFrame === i + 1 ? 'active' : ''}`} style={{
                flex: 1,
                borderRight: i < 9 ? '1px solid var(--glass-border)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                minWidth: is10th ? '60px' : '40px'
            }}>
                <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', textAlign: 'center', padding: '2px', borderBottom: '1px solid var(--glass-border)' }}>
                    {i + 1}
                </div>
                <div style={{ display: 'flex', flex: 1, borderBottom: '1px solid var(--glass-border)' }}>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: '0.8rem', padding: '4px' }}>{t1 !== undefined ? displayT1 : ''}</div>
                    <div style={{ flex: 1, borderLeft: '1px solid var(--glass-border)', textAlign: 'center', fontSize: '0.8rem', padding: '4px' }}>{t2 !== undefined ? displayT2 : ''}</div>
                    {is10th && (
                        <div style={{ flex: 1, borderLeft: '1px solid var(--glass-border)', textAlign: 'center', fontSize: '0.8rem', padding: '4px' }}>{t3 !== undefined ? displayT3 : ''}</div>
                    )}
                </div>
                <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem', padding: '4px', height: '24px' }}>
                    {cumulativeScores[i] !== null ? cumulativeScores[i] : ''}
                </div>
            </div>
        );
    };

    return (
        <div className="card" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--neon-blue)', boxShadow: '0 0 10px rgba(0, 210, 255, 0.2)' }}>
            <style>{`
        .score-frame.active {
          background: rgba(0, 210, 255, 0.1);
        }
      `}</style>
            <div style={{ display: 'flex' }}>
                {[...Array(10)].map((_, i) => renderFrame(i))}
            </div>
        </div>
    );
};

export default ScoreCard;
