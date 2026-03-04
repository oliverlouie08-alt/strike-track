export const calculateFrameScores = (frames) => {
    const scores = [];
    let runningTotal = 0;

    for (let i = 0; i < 10; i++) {
        const frame = frames[i];
        if (!frame) {
            scores.push(null);
            continue;
        }

        const t1 = frame.firstThrow;
        const t2 = frame.secondThrow;
        const t3 = frame.thirdThrow;

        let frameScore = 0;
        let isComplete = false;

        if (i < 9) { // Frames 1-9
            if (t1 === 10) { // Strike
                const bonus = getStrikeBonus(frames, i);
                if (bonus !== null) {
                    frameScore = 10 + bonus;
                    isComplete = true;
                }
            } else if (t1 !== undefined && t2 !== undefined) {
                if (t1 + t2 === 10) { // Spare
                    const bonus = getSpareBonus(frames, i);
                    if (bonus !== null) {
                        frameScore = 10 + bonus;
                        isComplete = true;
                    }
                } else {
                    frameScore = t1 + t2;
                    isComplete = true;
                }
            }
        } else { // 10th Frame
            if (t1 !== undefined && t2 !== undefined) {
                if (t1 + t2 >= 10) { // Strike or Spare
                    if (t3 !== undefined) {
                        frameScore = t1 + t2 + t3;
                        isComplete = true;
                    }
                } else {
                    frameScore = t1 + t2;
                    isComplete = true;
                }
            }
        }

        if (isComplete) {
            runningTotal += frameScore;
            scores.push(runningTotal);
        } else {
            scores.push(null);
        }
    }
    return scores;
};

const getStrikeBonus = (frames, index) => {
    const next = frames[index + 1];
    if (!next || next.firstThrow === undefined) return null;

    if (next.firstThrow === 10 && index < 8) {
        const nextNext = frames[index + 2];
        if (!nextNext || nextNext.firstThrow === undefined) return null;
        return 10 + nextNext.firstThrow;
    }

    if (next.secondThrow === undefined && index < 9) {
        return null;
    }

    return next.firstThrow + (next.secondThrow || 0);
};

const getSpareBonus = (frames, index) => {
    const next = frames[index + 1];
    if (!next || next.firstThrow === undefined) return null;
    return next.firstThrow;
};

export const calculateTotalScore = (frames) => {
    const scores = calculateFrameScores(frames);
    // Find the last non-null cumulative score
    for (let i = 9; i >= 0; i--) {
        if (scores[i] !== null) return scores[i];
    }
    return 0;
};
