
const N = 100;
const S = 7;
let cells;

function setup() {
  createCanvas(N * S, N * S);
  frameRate(18);
  noStroke();
  reset();
}

function reset() {
  cells = Array.from({ length: N }, () =>
    Array.from({ length: N }, () => random() < 0.23 ? 1 : 0)
  );
}

function draw() {
  background(5, 10, 15, 90);

  if (frameCount % 320 === 0) reset();

  const next = cells.map((row, y) =>
    row.map((alive, x) => {
      let n = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++)
          if (dx || dy)
            n += cells[(y + dy + N) % N][(x + dx + N) % N];

      const state = n === 3 || (alive && n === 2) ? 1 : 0;

      if (state) {
        if (alive) fill(35, 190, 110);
        else fill(170, 255, 210);
        rect(x * S, y * S, S - 1, S - 1);
      }
      return state;
    })
  );

  cells = next;
}
