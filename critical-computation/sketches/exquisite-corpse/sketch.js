let lean = 0;
let catX = 200;
let catY = 415;
let mx = 200;
let my = 0;

function setup() {
  let canvas = createCanvas(400, 600);
  canvas.parent("sketch-exquisite-corpse");
  describe("A line drawn figure with a wide, toothy mouth, zigzag torso, star hands and a small color changing cat in its belly. It leans toward the mouse.");
  frameRate(30);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    frameRate(6);
  }
}

function draw() {
  background(255);
  stroke(20);
  strokeWeight(2.5);
  mx = (mouseX - 50) / 0.75;
  my = mouseY / 0.75;
  let targetLean = constrain((mx - 200) * 0.4, -70, 70);
  lean = lerp(lean, targetLean, 0.1);
  translate(50, 0);
  scale(0.75);
  drawHead(200, 95);

  push();
  translate(0, 200);
  drawTorso();
  pop();

  push();
  translate(0, 600);
  drawLegs();
  pop();
}

function drawHead(x, y) {
  push();
  translate(x, y);
  fill(255);

  let open = 40;
  if (mouseIsPressed) {
    open = 25 + sin(frameCount * 0.4) * 20;
  }

  ellipse(0, -28, 92, 100);
  noFill();
  beginShape();
  vertex(-38, 22);
  vertex(-34, 50 + open);
  vertex(-20, 64 + open);
  vertex(20, 64 + open);
  vertex(34, 50 + open);
  vertex(38, 22);
  endShape();

  noStroke();
  fill("black");
  rect(-30, 24, 60, 28 + open);

  stroke("black");
  strokeWeight(1);
  fill(255);
  for (let i = 0; i < 9; i++) {
    let tx = -30.5 + i * 7;
    rect(tx, 24, 5, 12);
    rect(tx, 40 + open, 5, 12);
  }

  let angle = atan2(my - y, mx - x);
  let distance = min(6, dist(mx, my, x, y) / 25);

  drawEye(-24, -1, angle, distance, 1);
  drawEye(24, 1, angle, distance, 1);

  noStroke();
  fill("black");
  ellipse(-4, 6, 4, 6);
  ellipse(4, 6, 4, 6);
  pop();
}

function drawEye(x, side, angle, distance, blink) {
  push();
  translate(x, -20);
  rotate(-side * 0.25);
  scale(1, blink);
  stroke(20);
  strokeWeight(2.5);
  fill("black");
  ellipse(0, 0, 40, 30);
  noStroke();
  fill(255);
  circle(cos(angle) * distance, sin(angle) * distance, 6);
  pop();
}

function drawTorso() {
  noFill();

  beginShape();
  for (let i = 0; i <= 10; i++) {
    let y = i * 40;
    let edgeX = 115;
    if (i % 2 == 1) {
      edgeX = 139;
    }
    edgeX = edgeX + lean * sin(PI * y / 400);
    vertex(edgeX, y);
  }
  endShape();

  beginShape();
  for (let i = 0; i <= 10; i++) {
    let y = i * 40;
    let edgeX = 285;
    if (i % 2 == 1) {
      edgeX = 261;
    }
    edgeX = edgeX + lean * sin(PI * y / 400);
    vertex(edgeX, y);
  }
  endShape();
  line(115, 0, 193, 0);
  line(285, 0, 207, 0);
  line(115, 400, 178, 400);
  line(285, 400, 222, 400);
  catX = 192 + lean;
  push();
  translate(catX, 215);
  fill(255);
  arc(0, 0, 100, 80, PI, TWO_PI, CHORD);
  drawCat();
  pop();

  let shoulderBend = lean * sin(PI * 80 / 400);
  drawArm(115 + shoulderBend, -1);
  drawArm(285 + shoulderBend, 1);
}

function drawArm(shoulderX, side) {
  let shoulderY = 80;
  let handX = shoulderX + (mx - shoulderX) * 0.35;
  let handY = shoulderY + ((my - 200) - shoulderY) * 0.35;
  line(shoulderX, shoulderY, handX, handY);
  drawStar(handX, handY, 0);
}

function drawStar(x, y, angle) {
  push();
  translate(x, y);
  rotate(angle);
  line(-10, 0, 10, 0);
  rotate(PI / 3);
  line(-10, 0, 10, 0);
  rotate(PI / 3);
  line(-10, 0, 10, 0);
  pop();
}

function drawCat() {
  push();
  translate(0, -1);
  strokeWeight(2);

  colorMode(HSB);
  let catColor = color((frameCount * 2) % 360, 80, 80);
  fill(catColor);

  line(22, -4, 38, -20);
  ellipse(10, -6, 34, 16);
  ellipse(-10, -14, 24, 20);
  triangle(-20, -20, -18, -31, -12, -23);
  triangle(-8, -23, -3, -31, 0, -20);

  noStroke();
  fill(20);
  ellipse(-14, -15, 2.6, 2.6);
  ellipse(-6, -15, 2.6, 2.6);
  pop();
}

function drawLegs() {
  drawLeg(-1);
  drawLeg(1);
}

function drawLeg(side) {
  let angle = side * 0.06;

  push();
  translate(200 + side * 22, 0);
  rotate(angle);
  line(-12, 0, -6, 150);
  line(12, 0, 6, 150);

  translate(0, 150);
  rotate(-angle * 0.8);
  scale(side, 1);
  fill(255);
  beginShape();
  vertex(-5, 0);
  vertex(25, 6);
  vertex(55, 20);
  vertex(50, 30);
  vertex(0, 22);
  vertex(-8, 12);
  endShape(CLOSE);
  pop();
}