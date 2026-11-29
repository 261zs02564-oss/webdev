
function setup() {
  createCanvas(700, 700);
  colorMode(HSB, 360, 100, 100);
  noStroke();
}

function draw() {
  background(235, 40, 6);
  const t = frameCount * 0.025;

  const ax = width / 2 + cos(t * 0.7) * 180;
  const ay = height / 2 + sin(t * 0.7) * 180;
  const bx = width / 2 + cos(t * 0.5 + PI) * 180;
  const by = height / 2 + sin(t * 0.5 + PI) * 180;

  for (let y = 5; y < height; y += 10) {
    for (let x = 5; x < width; x += 10) {
      const a = sin(dist(x, y, ax, ay) * 0.09 - t * 3);
      const b = sin(dist(x, y, bx, by) * 0.09 - t * 3);
      const v = (a + b) / 2;

      fill(210 + v * 120, 75, 95);
      circle(x, y, 1 + pow(abs(v), 1.6) * 9);
    }
  }
}
