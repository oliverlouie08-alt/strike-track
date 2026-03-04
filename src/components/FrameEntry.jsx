import React, { useState, useEffect } from 'react';
import PinPicker from './PinPicker';
import ScoreCard from './ScoreCard';
import { arsenalRepo } from '../db';
import { ChevronLeft, RotateCcw, CheckCircle } from 'lucide-react';

const FrameEntry = ({ onGameComplete }) => {
    const [currentFrame, setCurrentFrame] = useState(1);
    const [currentThrow, setCurrentThrow] = useState(1);
    const [standingPins, setStandingPins] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const [frames, setFrames] = useState(Array(10).fill().map((_, i) => ({
        frameNumber: i + 1,
        firstThrow: undefined,
        secondThrow: undefined,
        thirdThrow: undefined,
        ballUsedId: null
    })));
    const [arsenal, setArsenal] = useState([]);
    const [selectedBall, setSelectedBall] = useState(null);

    useEffect(() => {
        loadArsenal();
    }, []);

    const loadArsenal = async () => {
        const data = await arsenalRepo.getActive();
        setArsenal(data);
        if (data.length > 0) setSelectedBall(data[0].id);
    };

    const handlePinToggle = (pin) => {
        if (standingPins.includes(pin)) {
            setStandingPins(standingPins.filter(p => p !== pin));
        } else {
            setStandingPins([...standingPins, pin]);
        }
    };

    const currentPinsDown = 10 - standingPins.length;

    const nextThrow = () => {
        const newFrames = [...frames];
        const frameIndex = currentFrame - 1;
        const f = { ...newFrames[frameIndex] };

        f.ballUsedId = selectedBall;

        if (currentFrame < 10) {
            if (currentThrow === 1) {
                f.firstThrow = currentPinsDown;
                if (currentPinsDown === 10) {
                    f.secondThrow = 0;
                    newFrames[frameIndex] = f;
                    setFrames(newFrames);
                    setCurrentFrame(currentFrame + 1);
                    setStandingPins([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
                } else {
                    newFrames[frameIndex] = f;
                    setFrames(newFrames);
                    setCurrentThrow(2);
                    // Standing pins remain
                }
            } else {
                f.secondThrow = currentPinsDown - (f.firstThrow || 0);
                newFrames[frameIndex] = f;
                setFrames(newFrames);
                setCurrentFrame(currentFrame + 1);
                setCurrentThrow(1);
                setStandingPins([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
            }
        } else {
            // 10th Frame Logic
            if (currentThrow === 1) {
                f.firstThrow = currentPinsDown;
                newFrames[frameIndex] = f;
                setFrames(newFrames);
                if (currentPinsDown === 10) {
                    setStandingPins([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
                }
                setCurrentThrow(2);
            } else if (currentThrow === 2) {
                const prev = f.firstThrow || 0;
                if (prev === 10) {
                    f.secondThrow = currentPinsDown;
                } else {
                    f.secondThrow = currentPinsDown - prev;
                }

                newFrames[frameIndex] = f;
                setFrames(newFrames);

                if (prev === 10 || (prev + (f.secondThrow || 0) === 10)) {
                    setCurrentThrow(3);
                    setStandingPins([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
                } else {
                    onGameComplete(newFrames);
                }
            } else {
                f.thirdThrow = currentPinsDown;
                newFrames[frameIndex] = f;
                setFrames(newFrames);
                onGameComplete(newFrames);
            }
        }
    };

    return (
        <div className="frame-entry">
            <ScoreCard frames={frames} currentFrame={currentFrame} />

            <div className="card" style={{ marginTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h2 className="neon-text">Frame {currentFrame}</h2>
                    <div style={{ color: 'var(--neon-pink)', fontWeight: 'bold' }}>Throw {currentThrow}</div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-dim)' }}>EQUIPMENT</label>
                    <select
                        value={selectedBall || ''}
                        onChange={(e) => setSelectedBall(Number(e.target.value))}
                        style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'var(--bg-deep)', color: 'white', border: '1px solid var(--glass-border)' }}
                    >
                        {arsenal.map(ball => (
                            <option key={ball.id} value={ball.id}>{ball.name}</option>
                        ))}
                    </select>
                </div>

                <PinPicker standingPins={standingPins} onToggle={handlePinToggle} />

                <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <button onClick={() => setStandingPins([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])} style={{ background: 'var(--glass)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <RotateCcw size={18} /> Reset
                    </button>
                    <button className="primary" onClick={nextThrow} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        Next <CheckCircle size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FrameEntry;
