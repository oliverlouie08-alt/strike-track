import Dexie from 'dexie';

export const db = new Dexie('StrikeTrackDB');

db.version(1).stores({
    arsenal: '++id, name, brand, retired',
    sessions: '++id, date, location',
    games: '++id, sessionId',
    frames: '++id, gameId, frameNumber, ballUsedId'
});

// Repository functions
export const arsenalRepo = {
    getAll: () => db.arsenal.toArray(),
    getActive: () => db.arsenal.where('retired').equals(0).toArray(),
    add: (ball) => db.arsenal.add({ ...ball, retired: 0 }),
    update: (id, changes) => db.arsenal.update(id, changes),
    delete: (id) => db.arsenal.delete(id),
};

export const sessionsRepo = {
    getAll: () => db.sessions.orderBy('date').reverse().toArray(),
    add: (session) => db.sessions.add({ ...session, date: new Date().toISOString() }),
    getById: (id) => db.sessions.get(id),
};

export const gamesRepo = {
    getBySession: (sessionId) => db.games.where('sessionId').equals(sessionId).toArray(),
    add: (game) => db.games.add(game),
    getById: (id) => db.games.get(id),
};

export const framesRepo = {
    getByGame: (gameId) => db.frames.where('gameId').equals(gameId).sortBy('frameNumber'),
    add: (frame) => db.frames.add(frame),
    update: (id, changes) => db.frames.update(id, changes),
    bulkAdd: (frames) => db.frames.bulkAdd(frames),
};
