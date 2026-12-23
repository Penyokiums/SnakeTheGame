function getThemeColor(varName, fallback) {
  const value = getComputedStyle(document.body).getPropertyValue(varName).trim();
  return value || fallback;
}

function colorToRgb(colorStr) {
  const temp = document.createElement('div');
  temp.style.color = colorStr;
  document.body.appendChild(temp);
  const computed = getComputedStyle(temp).color;
  document.body.removeChild(temp);

  const match = computed.match(/\d+/g);
  return match
    ? { r: Number(match[0]), g: Number(match[1]), b: Number(match[2]) }
    : { r: 18, g: 69, b: 131 };
}

function triggerGameOver() {
  const LoseSound = new Audio('assets/sounds/LoseSound.mp3');
  clearInterval(gameLoop);
  clearTimeout(hungerTimer);
  document.getElementById('gameOverDiv').style.display = 'block';
  LoseSound.play();
  draw();
}

function resetHungerTimer() {
  clearTimeout(hungerTimer);
  lastEatTime = Date.now();
  if (gameMode === 'hungry') {
    hungerTimer = setTimeout(() => {
      triggerGameOver();
    }, 15000);
  }
}

function renderLoop() {
  draw();
  requestAnimationFrame(renderLoop);
}

function getSnakeColor(isHead) {
  const cssColor = isHead
    ? getThemeColor('--snake-head', '#124583')
    : getThemeColor('--snake-body', '#2c51ad');

  if (gameMode !== 'hungry') {
    return cssColor;
  }

  const start = colorToRgb(cssColor);
  const end = isHead ? { r: 27, g: 138, b: 47 } : { r: 56, g: 196, b: 78 };

  const elapsed = Date.now() - lastEatTime;
  const progress = Math.min(1, Math.max(0, elapsed / 15000));

  const r = Math.round(start.r + (end.r - start.r) * progress);
  const g = Math.round(start.g + (end.g - start.g) * progress);
  const b = Math.round(start.b + (end.b - start.b) * progress);

  return `rgb(${r}, ${g}, ${b})`;
}

function initApples() {
  apples = [];

  const count = gameMode === 'garden' ? 20 : 1;
  for (let i = 0; i < count; i++) {
    const newApple = createApple();
    if (newApple) {
      apples.push(newApple);
    }
  }
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function createApple() {
  const freeCells = [];

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const occupiedBySnake = snake.some(segment => segment.x === x && segment.y === y);
      const occupiedByApple = apples.some(a => a.x === x && a.y === y);

      if (!occupiedBySnake && !occupiedByApple) {
        freeCells.push({ x, y });
      }
    }
  }

  if (freeCells.length === 0) {
    return null;
  }

  const chosen = freeCells[Math.floor(Math.random() * freeCells.length)];
  return {
    x: chosen.x,
    y: chosen.y,
    spawnTime: Date.now()
  };
}

function reverseSnake() {
  snake.reverse();

  if (snake.length >= 2) {
    const newHead = snake[0];
    const neck = snake[1];

    let dx = newHead.x - neck.x;
    let dy = newHead.y - neck.y;

    if (dx > 1) dx = -1;
    if (dx < -1) dx = 1;
    if (dy > 1) dy = -1;
    if (dy < -1) dy = 1;

    dir = { x: dx, y: dy };
    nextDir = { x: dx, y: dy };
  } else {
    dir = { x: -dir.x, y: -dir.y };
    nextDir = { x: dir.x, y: dir.y };
  }
}

function updateScore() {
  scoreElement.textContent = String(score).padStart(6, '0');
}

function update() {
  dir = nextDir;

  const head = snake[0];
  const newHead = {
    x: (head.x + dir.x + N) % N,
    y: (head.y + dir.y + N) % N
  };

  const eatenIndex = apples.findIndex(a => a.x === newHead.x && a.y === newHead.y);
  const ateApple = eatenIndex !== -1;

  const bodyToCheck = ateApple ? snake : snake.slice(0, -1);

  if (bodyToCheck.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
    triggerGameOver();
    return;
  }

  snake.unshift(newHead);

  if (ateApple) {
    const eatingSound = new Audio('assets/sounds/EatingSound.mp3');
    score += Math.floor(Math.random() * (200 - 150 + 1)) + 150;
    updateScore();
    eatingSound.play();
    apples.splice(eatenIndex, 1);

    if (gameMode === 'flip') {
      reverseSnake();
    }

    const nextApple = createApple();
    if (nextApple) {
      apples.push(nextApple);
    }

    if (gameMode === 'hungry') {
      resetHungerTimer();
    }
  } else {
    snake.pop();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = getThemeColor('--grid-line', '#5ed35ecb');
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

  ctx.imageSmoothingEnabled = false;

   const SPAWN_DURATION = 250; // длительность анимации в мс
  const now = Date.now();

  apples.forEach(apple => {
    const elapsed = now - (apple.spawnTime || 0);
    const progress = Math.min(1, Math.max(0, elapsed / SPAWN_DURATION));
    const scale = progress < 1 ? easeOutBack(progress) : 1;

    const centerX = (apple.x + 0.5) * CELL_SIZE;
    const centerY = (apple.y + 0.5) * CELL_SIZE;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.scale(scale, scale);
    ctx.globalAlpha = Math.min(1, progress * 1.5);

    if (appleImg.complete && appleImg.naturalWidth > 0) {
      const padding = Math.floor(CELL_SIZE * 0.1);
      const size = CELL_SIZE - padding * 2;
      ctx.drawImage(
        appleImg,
        -size / 2,
        -size / 2,
        size,
        size
      );
    } else {
      ctx.fillStyle = '#e53935';
      ctx.beginPath();
      ctx.arc(0, 0, CELL_SIZE * 0.32, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  });


  snake.forEach((segment, index) => {
    ctx.fillStyle = getSnakeColor(index === 0);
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
