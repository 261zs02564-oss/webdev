
let particles = [];

function setup() {
  createCanvas(700, 700);
  colorMode(HSB, 360, 100, 100, 100);
  background(230, 40, 5);
  strokeWeight(1);

  for (let i = 0; i < 1500; i++) {
    particles.push(createVector(random(width), random(height)));
  }
}

function draw() {
  background(230, 40, 5, 5);
  const t = frameCount * 0.002;

  for (const p of particles) {
    const a = noise(p.x * 0.004, p.y * 0.004, t) * TAU * 3;
    const x = p.x + cos(a) * 2;
    const y = p.y + sin(a) * 2;

    const hue = 150 + noise(p.x * 0.005, p.y * 0.005) * 170;
    stroke(hue, 75, 100, 45);
    line(p.x, p.y, x, y);

    p.set(x, y);

    if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
      p.set(random(width), random(height));
    }
  }
}
