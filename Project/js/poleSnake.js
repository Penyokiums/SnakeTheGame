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

let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };

document.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();

  if (key === 'arrowup' || key === 'w') {
    if (dir.y !== 1) nextDir = { x: 0, y: -1 };
  } else if (key === 'arrowdown' || key === 's') {
    if (dir.y !== -1) nextDir = { x: 0, y: 1 };
  } else if (key === 'arrowleft' || key === 'a') {
    if (dir.x !== 1) nextDir = { x: -1, y: 0 };
  } else if (key === 'arrowright' || key === 'd') {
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

  snake.unshift(newHead);
  snake.pop();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#d0d7de';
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

  snake.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? '#124583' : '#2c51ad';
    ctx.fillRect(
      segment.x * CELL_SIZE + 1,
      segment.y * CELL_SIZE + 1,
      CELL_SIZE - 2,
      CELL_SIZE - 2
    );
  });
}

draw();
setInterval(() => {
  update();
  draw();
}, STEP_MS);
