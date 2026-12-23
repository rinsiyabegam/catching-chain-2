export const CONFIG = {
  width: 800,
  height: 600,
  maxDeltaTime: 0.05,
  storageKey: 'catching_chain_best_score',

  player: {
    width: 112,
    height: 18,
    y: 540,
    speed: 520,
    color: '#38bdf8',
  },

  items: {
    minRadius: 12,
    maxRadius: 16,
    baseSpeed: 170,
    speedRampPerSecond: 3.5,
    baseSpawnInterval: 0.95,
    minSpawnInterval: 0.38,
    spawnRampPerSecond: 0.012,
    colors: ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24'],
  },

  startingLives: 3,
};
