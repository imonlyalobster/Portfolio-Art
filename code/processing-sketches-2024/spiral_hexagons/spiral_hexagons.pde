int numShapes = 100; // Number of shapes to draw
float time = 0; // Time variable for animation

void setup() {
 size(800, 800);
 background(0);
 frameRate(30); // Set the frame rate to 30 fps
}

void draw() {
 background(0); // Clear the background to black on each frame
  translate(width / 2, height / 2); // Translate to the center of the window

  stroke(255); // Set the stroke color to white
  noFill(); // No fill for the shapes

 // Draw spiraling geometric shapes
  for (int i = 0; i < numShapes; i++) {
 float angle = time + i * TWO_PI / numShapes;
 float radius = 5 + i * 2;
 float x = cos(angle) * radius;
 float y = sin(angle) * radius;

  pushMatrix();
 translate(x, y);
 rotate(angle);
 drawGeometricShape(map(sin(time + i * 0.1), -1, 1, 10, 50));
 popMatrix();
 }

 // Update time for animation
  time += 0.02;
}

void drawGeometricShape(float size) {
 beginShape();
 for (int i = 0; i < 6; i++) {
 float angle = TWO_PI / 6 * i;
 float x = cos(angle) * size;
 float y = sin(angle) * size;
 vertex(x, y);
 }
 endShape(CLOSE);
}
