let r = 255;
let g = 215;
let b = 0;

let colorIndex = 0;

let legoColor = [
  [255, 215, 0],
  [248, 235, 215],
  [252, 192, 161],
  [210, 160, 110],
  [120, 80, 60]
];

let headX = 200;
let headY = 200;

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("sketch-face-generator");
  describe("A toy brick style face that blinks. Its eyes and mouth follow the mouse, and clicking changes its skin color.");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    frameRate(6);
  }
}

function draw() {
  background(240, 240, 250);

  fill(r, g, b);
  stroke(0);
  strokeWeight(2);

  rect(headX - 45, headY - 120, 90, 40, 10);
  rect(headX - 55, headY + 80, 110, 25, 10);
  rect(headX - 100, headY - 90, 200, 180, 45);

  noFill();
  stroke(0);
  strokeWeight(4);
  arc(headX - 40, headY - 30, 40, 20, PI + 0.5, TWO_PI - 0.2);
  arc(headX + 40, headY - 30, 40, 20, PI + 0.2, TWO_PI - 0.5);

  if (random(100) < 1) { 
    noFill();
    stroke(0);
    strokeWeight(3);
    arc(headX - 40, headY - 10, 25, 15, 0, PI);
    arc(headX + 40, headY - 10, 25, 15, 0, PI);
  } else {
	  
    fill(0);
    noStroke();
    ellipse(headX - 40, headY - 10, 30, 35);
    ellipse(headX + 40, headY - 10, 30, 35); 

    let pupilOffsetX = map(mouseX, 0, width, -4, 4);
    let pupilOffsetY = map(mouseY, 0, height, -4, 4);

    pupilOffsetX = constrain(pupilOffsetX, -5, 7);
    pupilOffsetY = constrain(pupilOffsetY, -8, 8);

    fill(255);
    ellipse(headX - 40 + pupilOffsetX, headY - 10 + pupilOffsetY, 8, 8);
    ellipse(headX + 40 + pupilOffsetX, headY - 10 + pupilOffsetY, 8, 8);
  }

  stroke(0);
  strokeWeight(3);
  fill(0);
  let mouthWidth = map(mouseX, 0, width, 20, 70);
  let mouthHeight = map(mouseY, 0, height, 2, 50);
  arc(headX, headY + 35, mouthWidth, mouthHeight, 0, PI, CHORD);
}

function mousePressed() {
  colorIndex++;
  if (colorIndex >= legoColor.length) {
    colorIndex = 0; 
  }

  r = legoColor[colorIndex][0];
  g = legoColor[colorIndex][1];
  b = legoColor[colorIndex][2];
}

function keyPressed() {
  if (key === 'r') {
    r = 255;
    g = 215;
    b = 0;
    colorIndex = 0;
  }
}