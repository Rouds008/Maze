const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let level = 1;
let score = 0;
let moves = 0;
let size;          // maze size (number of cells per side)
let grid;          // 1 = wall, 0 = path
let playerX, playerY;
let won = false;
let bestMoves;     // fewest moves needed to reach the star

// Find the shortest path length from start to goal (BFS)
function shortestPath() {
  const dist = Array.from({ length: size }, () => Array(size).fill(-1));
  const queue = [[1, 1]];
  dist[1][1] = 0;

  while (queue.length) {
    const [x, y] = queue.shift();
    if (x === size - 2 && y === size - 2) return dist[y][x];

    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      if (grid[ny][nx] === 0 && dist[ny][nx] === -1) {
        dist[ny][nx] = dist[y][x] + 1;
        queue.push([nx, ny]);
      }
    }
  }
}

// Read a CSS color variable (so the maze matches light/dark mode)
function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name);
}
// Open some extra walls so there is more than one path to the star
function addShortcuts() {
  // fewer shortcuts every level = harder maze
  const chance = Math.max(0.03, 0.3 - level * 0.025);

  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      if (grid[y][x] !== 1) continue;
      if ((x + y) % 2 === 0) continue; // only walls between two cells

      const horizontal = grid[y][x - 1] === 0 && grid[y][x + 1] === 0;
      const vertical = grid[y - 1][x] === 0 && grid[y + 1][x] === 0;

      if ((horizontal || vertical) && Math.random() < chance) {
        grid[y][x] = 0;
      }
    }
  }
}
// Create a random maze using the "recursive backtracker" method
function generateMaze() {
  size = Math.min(7 + level * 2, 21); // bigger maze every level (max 21)
  grid = Array.from({ length: size }, () => Array(size).fill(1));

  function carve(x, y) {
    grid[y][x] = 0;
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]
      .sort(() => Math.random() - 0.5);

    for (const [dx, dy] of directions) {
      const nx = x + dx * 2;
      const ny = y + dy * 2;
      const inside = nx > 0 && ny > 0 && nx < size - 1 && ny < size - 1;
      if (inside && grid[ny][nx] === 1) {
        grid[y + dy][x + dx] = 0; // open the wall between the two cells
        carve(nx, ny);
      }
    }
  }

  carve(1, 1);
  addShortcuts();          // make extra paths
  bestMoves = shortestPath();

  playerX = 1;
  playerY = 1;
  moves = 0;
  won = false;
  document.getElementById("message").textContent = "";
  updateInfo();
  draw();
}

// Draw the maze, the goal and the player
function draw() {
  const cell = canvas.width / size;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      ctx.fillStyle = grid[y][x] ? cssVar("--wall") : cssVar("--path");
      ctx.fillRect(x * cell, y * cell, cell, cell);
    }
  }

  ctx.font = cell * 0.75 + "px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("⭐", (size - 2 + 0.5) * cell, (size - 2 + 0.5) * cell); // goal
  ctx.fillText("🚗", (playerX + 0.5) * cell, (playerY + 0.5) * cell);   // player
}

// Update the level / moves / score text
function updateInfo() {
  document.getElementById("level").textContent = level;
  document.getElementById("moves").textContent = moves;
  document.getElementById("score").textContent = score;
}

// Move the player if the next cell is not a wall
function move(dx, dy) {
  if (won) return;

  const newX = playerX + dx;
  const newY = playerY + dy;

  if (grid[newY] && grid[newY][newX] === 0) {
    playerX = newX;
    playerY = newY;
    moves++;
  }

  // Reached the star?
  if (playerX === size - 2 && playerY === size - 2) {
    won = true;

    // Fewer extra moves = more stars (stricter every level)
    const threeStars = Math.max(1.05, 1.3 - level * 0.03);
    const twoStars = Math.max(1.3, 1.8 - level * 0.05);

    let stars = 1;
    if (moves <= Math.ceil(bestMoves * threeStars)) stars = 3;
    else if (moves <= Math.ceil(bestMoves * twoStars)) stars = 2;

    score += stars;
    document.getElementById("message").textContent =
      "⭐".repeat(stars) + " Great job! (best: " + bestMoves + " moves)";
    setTimeout(() => {
      level++;
      generateMaze();
    }, 1200);
  }

  updateInfo();
  draw();
}

// Keyboard controls
document.addEventListener("keydown", (e) => {
  const keys = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
  };
  if (keys[e.key]) {
    e.preventDefault();
    move(...keys[e.key]);
  }
});

// On-screen button controls
document.getElementById("up").addEventListener("click", () => move(0, -1));
document.getElementById("down").addEventListener("click", () => move(0, 1));
document.getElementById("left").addEventListener("click", () => move(-1, 0));
document.getElementById("right").addEventListener("click", () => move(1, 0));

// Start the game
generateMaze();