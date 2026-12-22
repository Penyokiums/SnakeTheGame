const N = 20; // размер поля
const M = 8; // длина змейки
const CELL_SIZE = 32;
const STEP_MS = 180;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = N * CELL_SIZE;
canvas.height = N * CELL_SIZE;

const startX = Math.floor(N / 2);
const startY = Math.floor(N / 2);
const snake = [];

let apple = createApple();

let score = 0;
const scoreElement = document.getElementById('score');

let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let gameLoop;

// Визуальное заполнение змейки
for (let i = 0; i < M; i++) {
  snake.push({
    x: (startX - i + N) % N,
    y: startY
  });
}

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
draw();
gameLoop = setInterval(() => {
  update();
  draw();
}, STEP_MS);


const tryAgainButton = document.getElementById('tryAgainButton');
const menuButton = document.getElementById('menuButton');

// Функционал кнопки "Ещё раз?"
if (tryAgainButton) {
  tryAgainButton.addEventListener('click', () => {
    clearInterval(gameLoop);
    document.getElementById('gameOverDiv').style.display = 'none';

    snake.length = 0;
    for (let i = 0; i < M; i++) {
      snake.push({ x: (startX - i + N) % N, y: startY });
    }

    apple = createApple();

    score = 0;
    updateScore();

    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };

    draw();
    gameLoop = setInterval(() => {
      update();
      draw();
    }, STEP_MS);
  });
}

// Функционал кнопки "Главное меню"
if (menuButton) {
  menuButton.addEventListener('click', () => {
    window.location.href = 'mainMenu.html';
  });
}

