const gameMode = localStorage.getItem('snakeMode') || 'classic';
const N = Number(localStorage.getItem('snakeSize')) || 20;
const M = Math.min(8, Math.floor(N / 2));
const CELL_SIZE = Math.floor(640 / N);
const STEP_MS = 180;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const currentFruit = localStorage.getItem('snakeFruit') || 'ябко.png';
const appleImg = new Image();
appleImg.src = `assets/sprites/${currentFruit}`;
appleImg.onload = () => {
  if (typeof draw === 'function') draw();
};

canvas.width = N * CELL_SIZE;
canvas.height = N * CELL_SIZE;

const startX = Math.floor(N / 2);
const startY = Math.floor(N / 2);
const snake = [];

let apples = [];
let score = 0;
const scoreElement = document.getElementById('score');

let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let gameLoop;
let hungerTimer;
let lastEatTime = Date.now();

const currentTheme = localStorage.getItem('snakeTheme') || 'theme-classic';
document.body.classList.add(currentTheme);

// Инициализация змейки и яблок
for (let i = 0; i < M; i++) {
  snake.push({
    x: (startX - i + N) % N,
    y: startY
  });
}

initApples();
resetHungerTimer();

// Управление
document.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();

  if (key === 'arrowup' || key === 'w' || key === 'ц') {
    if (dir.y !== 1) nextDir = { x: 0, y: -1 };
  } else if (key === 'arrowdown' || key === 's' || key === 'ы') {
    if (dir.y !== -1) nextDir = { x: 0, y: 1 };
  } else if (key === 'arrowleft' || key === 'a' || key === 'ф') {
    if (dir.x !== 1) nextDir = { x: -1, y: 0 };
  } else if (key === 'arrowright' || key === 'd' || key === 'в') {
    if (dir.x !== -1) nextDir = { x: 1, y: 0 };
  } else {
    return;
  }

  e.preventDefault();
});

// Игровой цикл
// Плавная отрисовка (60 FPS)
function renderLoop() {
  draw();
  requestAnimationFrame(renderLoop);
}
requestAnimationFrame(renderLoop);

// Логический цикл змейки (раз в STEP_MS)
gameLoop = setInterval(() => {
  update();
}, STEP_MS);

const tryAgainButton = document.getElementById('tryAgainButton');
const menuButton = document.getElementById('menuButton');

// Функционал кнопки "Ещё раз?"
if (tryAgainButton) {
  tryAgainButton.addEventListener('click', () => {
    clearInterval(gameLoop);
    clearTimeout(hungerTimer);
    document.getElementById('gameOverDiv').style.display = 'none';

    snake.length = 0;
    for (let i = 0; i < M; i++) {
      snake.push({ x: (startX - i + N) % N, y: startY });
    }

    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };

    score = 0;
    updateScore();

    initApples();
    resetHungerTimer();

    gameLoop = setInterval(() => {
      update();
    }, STEP_MS);
  });
}

// Функционал кнопки "Главное меню"
if (menuButton) {
  menuButton.addEventListener('click', () => {
    clearTimeout(hungerTimer);
    window.location.href = 'mainMenu.html';
  });
}

