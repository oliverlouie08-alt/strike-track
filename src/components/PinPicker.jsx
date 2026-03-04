import React from 'react';

const PinPicker = ({ standingPins, onToggle }) => {
    // Pin layout: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
    // In a triangle:
    //    7 8 9 10
    //     4 5 6
    //      2 3
    //       1
    const rows = [
        [7, 8, 9, 10],
        [4, 5, 6],
        [2, 3],
        [1]
    ];

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column-reverse',
            alignItems: 'center',
            gap: '1.5rem',
            padding: '2rem',
            background: 'rgba(0,0,0,0.2)',
            borderRadius: '20px'
        }}>
            {rows.map((row, i) => (
                <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
                    {row.map(pin => (
                        <button
                            key={pin}
                            onClick={() => onToggle(pin)}
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                border: '2px solid white',
                                background: standingPins.includes(pin)
                                    ? 'white'
                                    : 'transparent',
                                boxShadow: standingPins.includes(pin)
                                    ? '0 0 15px white'
                                    : 'none',
                                color: standingPins.includes(pin) ? 'black' : 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                transition: 'all 0.2s ease',
                                padding: 0
                            }}
                        >
                            {pin}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default PinPicker;
