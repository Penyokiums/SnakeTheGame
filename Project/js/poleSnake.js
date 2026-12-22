const N = 20; //размер поля
const M = 8; //длина змейки
const CELL_SIZE = 32;
const STEP_MS = 180;
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = N * CELL_SIZE;
canvas.height = N * CELL_SIZE;

const startX = Math.floor(N / 2);
const startY = Math.floor(N / 2);
const snake = [];

for (let i = 0; i < M; i++) {
  snake.push({
    x: (startX - i + N) % N,
    y: startY
  });
}

function createApple() {
  const freeCells = [];

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const occupied = snake.some(segment => segment.x === x && segment.y === y);

      if (!occupied) {
        freeCells.push({ x, y });
      }
    }
  }

  if (freeCells.length === 0) {
    return null; // свободных клеток больше нет
  }

  return freeCells[Math.floor(Math.random() * freeCells.length)];
}

let apple = createApple();

let score = 0;
const scoreElement = document.getElementById('score');

function updateScore() {
  scoreElement.textContent = String(score).padStart(4, '0');
}

let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let gameLoop;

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

function update() {
  dir = nextDir;

  const head = snake[0];
  const newHead = {
    x: (head.x + dir.x + N) % N,
    y: (head.y + dir.y + N) % N
  };

  const ateApple =
    apple !== null &&
    newHead.x === apple.x &&
    newHead.y === apple.y;

  const gameOverDiv = document.getElementById("gameOverDiv");

  // Если яблоко съедено, хвост не сдвинется — проверяем всю змейку.
  // Иначе хвост освободит клетку, поэтому его не проверяем.
  const bodyToCheck = ateApple ? snake : snake.slice(0, -1);

  // Game Over
  if (bodyToCheck.some(segment =>
    segment.x === newHead.x && segment.y === newHead.y
  )) {
    clearInterval(gameLoop);
    gameOverDiv.style.display = 'block';
    draw();

    return;
  }

  snake.unshift(newHead);

  if (ateApple) {
  score++;
  updateScore();

  apple = createApple();
} else {
  snake.pop();
}
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#5ed35ecb';
  ctx.lineWidth = 1;
  for (let i = 0; i <= N; i++) {
    const pos = i * CELL_SIZE;

    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, canvas.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(canvas.width, pos);
    ctx.stroke();
  }

  if (apple) {
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.arc(
    (apple.x + 0.5) * CELL_SIZE,
    (apple.y + 0.5) * CELL_SIZE,
    CELL_SIZE * 0.32,
    0,
    Math.PI * 2
  );
  ctx.fill();
}

  snake.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? '#124583' : '#2c51ad';
    ctx.fillRect(
      segment.x * CELL_SIZE + 1,
      segment.y * CELL_SIZE + 1,
      CELL_SIZE - 2,
      CELL_SIZE - 2
    );
  });

  
  const markerCenterX = ((snake[0].x + dir.x + N) % N + 0.5) * CELL_SIZE - dir.x * 5;
  const markerCenterY = ((snake[0].y + dir.y + N) % N + 0.5) * CELL_SIZE - dir.y * 5;
  const perpendicular = { x: -dir.y, y: dir.x };

  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(
    markerCenterX + dir.x * 4,
    markerCenterY + dir.y * 4
  );
  ctx.lineTo(
    markerCenterX - dir.x * 2 + perpendicular.x * 4,
    markerCenterY - dir.y * 2 + perpendicular.y * 4
  );
  ctx.lineTo(
    markerCenterX - dir.x * 2 - perpendicular.x * 4,
    markerCenterY - dir.y * 2 - perpendicular.y * 4
  );
  ctx.closePath();
  ctx.fill();
}

draw();
gameLoop = setInterval(() => {
  update();
  draw();
}, STEP_MS);

const tryAgainButton = document.getElementById('tryAgainButton');
const menuButton = document.getElementById('menuButton');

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

if (menuButton) {
  menuButton.addEventListener('click', () => {
    window.location.href = 'mainMenu.html';
  });
}
const savedTheme = localStorage.getItem("snakeTheme") || "theme-classic";
document.body.classList.add(savedTheme);