import { CONFIG } from './config.js';
import { Game } from './game.js';

const canvas = document.getElementById('gameCanvas');
const scoreValue = document.getElementById('scoreValue');
const chainValue = document.getElementById('chainValue');
const livesValue = document.getElementById('livesValue');
const bestValue = document.getElementById('bestValue');
const menuOverlay = document.getElementById('menuOverlay');
const gameOverOverlay = document.getElementById('gameOverOverlay');
const finalScore = document.getElementById('finalScore');
const finalBestChain = document.getElementById('finalBestChain');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

const ui = {
  updateHud({ score, chain, lives, best }) {
    scoreValue.textContent = String(score);
    chainValue.textContent = `x${chain}`;
    livesValue.textContent = String(lives);
    bestValue.textContent = String(best);
  },
  showMenu(visible) {
    menuOverlay.classList.toggle('visible', visible);
  },
  showGameOver(visible, score = 0, bestChain = 1) {
    finalScore.textContent = String(score);
    finalBestChain.textContent = `x${bestChain}`;
    gameOverOverlay.classList.toggle('visible', visible);
  },
};

const game = new Game(canvas, CONFIG, ui);

startBtn.addEventListener('click', () => game.start());
restartBtn.addEventListener('click', () => game.start());
