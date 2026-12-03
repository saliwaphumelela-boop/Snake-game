
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const message = document.getElementById("message");
const startButton = document.getElementById("start");

const size = 16;
const cells = 20;

let snake, food, direction, nextDirection;
let score = 0;
let timer = null;
let running = false;

function randomFood() {
  let position;

  do {
    position = {
      x: Math.floor(Math.random() * cells),
      y: Math.floor(Math.random() * cells)
    };
  } while (snake.some(part =>
    part.x === position.x && part.y === position.y
  ));

  return position;
}

function setup() {
  snake = [
    {x: 10, y: 10},
    {x: 9, y: 10},
    {x: 8, y: 10}
  ];

  direction = {x: 1, y: 0};
  nextDirection = {x: 1, y: 0};

  score = 0;
  scoreText.textContent = score;
  food = randomFood();

  draw();
}

function draw() {
  ctx.fillStyle = "#202d35";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff5959";
  ctx.fillRect(
    food.x * size,
    food.y * size,
    size - 2,
    size - 2
  );

  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#a2ffba" : "#55e68b";

    ctx.fillRect(
      part.x * size,
      part.y * size,
      size - 2,
      size - 2
    );
  });
}

function move() {
  direction = nextDirection;

  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y
  };

  const eating =
    head.x === food.x && head.y === food.y;

  const body = eating ? snake : snake.slice(0, -1);

  const hitWall =
    head.x < 0 || head.x >= cells ||
    head.y < 0 || head.y >= cells;

  const hitSnake = body.some(part =>
    part.x === head.x && part.y === head.y
  );

  if (hitWall || hitSnake) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    scoreText.textContent = score;
    food = randomFood();
  } else {
    snake.pop();
  }

  draw();
}

function endGame() {
  clearInterval(timer);
  running = false;
  message.textContent = "Game Over! Score: " + score;
  startButton.textContent = "Play Again";
}

function startGame() {
  clearInterval(timer);
  setup();

  running = true;
  message.textContent = "Good luck!";
  startButton.textContent = "Restart";

  timer = setInterval(move, 140);
}

function changeDirection(dir) {
  const directions = {
    up: {x: 0, y: -1},
    down: {x: 0, y: 1},
    left: {x: -1, y: 0},
    right: {x: 1, y: 0}
  };

  const newDir = directions[dir];

  if (!newDir || !running) return;

  if (
    newDir.x === -direction.x &&
    newDir.y === -direction.y
  ) return;

  nextDirection = newDir;
}

document.querySelectorAll("[data-dir]").forEach(button => {
  button.addEventListener("click", () => {
    changeDirection(button.dataset.dir);
  });
});

document.addEventListener("keydown", event => {
  const keys = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right"
  };

  if (keys[event.key]) {
    event.preventDefault();
    changeDirection(keys[event.key]);
  }
});

startButton.addEventListener("click", startGame);

setup();
