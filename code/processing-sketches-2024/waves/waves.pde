int numWaves = 10;
float time = 0;

void setup() {
 size(800, 800);
 background(0);
 frameRate(30);
}

void draw() {
 background(0);
 translate(width / 2, height / 2);
 noFill();

  for (int i = 0; i < numWaves; i++) {
 // Alternate between purple and white colors
  if (i % 2 == 0) {
 stroke(255); // White color
 } else {
 stroke(128, 0, 128); // Purple color
 }
 beginShape();
 for (float x = -width / 2; x < width / 2; x += 5) {
 float y = sin(x * 0.05 + time + i) * 50 + cos(x * 0.1 + time + i) * 20;
 vertex(x, y + i * 20);
 }
 endShape();
 }

  time += 0.02;
}
