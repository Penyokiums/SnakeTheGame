const gameMode = localStorage.getItem('snakeMode') || 'classic';
const N = Number(localStorage.getItem('snakeSize')) || 20;
const M = Math.min(8, Math.floor(N / 2));
const CELL_SIZE = Math.floor(640 / N);
const STEP_MS = 180;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = N * CELL_SIZE;
canvas.height = N * CELL_SIZE;

// Загружаем спрайты фруктов
const fruitPaths = [
  'assets/sprites/виноград.svg',
  'assets/sprites/вишня.svg',
  'assets/sprites/кокос.svg',
  'assets/sprites/ябко.svg'
];

const fruitSprites = fruitPaths.map((src) => {
  const img = new Image();
  img.src = src;
  return img;
});

const startX = Math.floor(N / 2);
const startY = Math.floor(N / 2);
const snake = [];

// Визуальное заполнение змейки
for (let i = 0; i < M; i++) {
  snake.push({
    x: (startX - i + N) % N,
    y: startY
  });
}

let apple = createApple();

let score = 0;
const scoreElement = document.getElementById('score');

let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let gameLoop;
let hungerTimer;
let lastEatTime = Date.now();

// Функция создания яблока со случайным спрайтом
function createApple() {
  let newApple;
  do {
    newApple = {
      x: Math.floor(Math.random() * N),
      y: Math.floor(Math.random() * N),
      spriteIndex: Math.floor(Math.random() * fruitSprites.length)
    };
  } while (snake.some((segment) => segment.x === newApple.x && segment.y === newApple.y));

  return newApple;
}

// Отрисовка яблока (вызывай внутри своей функции draw())
function drawApple() {
  const sprite = fruitSprites[apple.spriteIndex];
  if (sprite && sprite.complete) {
    ctx.drawImage(
      sprite,
      apple.x * CELL_SIZE,
      apple.y * CELL_SIZE,
      CELL_SIZE,
      CELL_SIZE
    );
  }
}

// Управление (в исходном виде)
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
    clearTimeout(hungerTimer);
    window.location.href = 'mainMenu.html';
  });
}
