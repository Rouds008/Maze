# 🚗 Maze Game

A simple maze game built with plain HTML, CSS and JavaScript. Drive the car through a randomly generated maze and reach the ⭐ using as few moves as possible.

## How to play

- Move the car with the **arrow keys** on a keyboard, or the **on-screen buttons** on a phone or tablet.
- Reach the ⭐ at the bottom-right corner of the maze to finish the level.
- The fewer moves you use, the more stars you earn:
  - ⭐⭐⭐ — close to the shortest possible path
  - ⭐⭐ — a bit longer than the shortest path
  - ⭐ — you reached the goal by a long way round
- After each level a new, harder maze is generated.

## Features

- Random maze every level, generated with the recursive backtracker algorithm
- Extra shortcuts are opened in the maze, so there is more than one path to the goal
- The shortest path is calculated with BFS, and the star rating is based on it
- Difficulty increases every level: bigger maze, fewer shortcuts and stricter star limits
- Level, moves and total stars shown at the top
- Touch-friendly controls
- Automatic light and dark mode

## Run it

No installation or build step is needed.

1. Download or clone this repository.
2. Open `index.html` in your browser.

## Project files

| File | Description |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Styling and light/dark theme colors |
| `script.js` | Game logic: maze generation, movement, scoring |

## Customize

In `script.js` you can change:

- `addShortcuts` → the `chance` value controls how many shortcuts the maze has
- `move` → `threeStars` and `twoStars` control how strict the star rating is
- `generateMaze` → the `size` formula controls how fast the maze grows (max 21)

## License

Free to use and modify.
