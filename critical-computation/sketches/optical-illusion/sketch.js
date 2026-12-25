let extraSize = 0;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-optical-illusion");
  describe("Thin red and blue rings ripple on a blue background. One set of red rings follows the mouse and makes shifting moiré patterns.");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    frameRate(6);
  }
}

function draw() {

  background('blue');
  noFill();

	extraSize = extraSize + 1;
	if (extraSize > 10) {
    extraSize = 0;
  }

for (let x = 100; x <= 500; x += 200) {
for (let d = 10; d < 600; d += 10) {

	if (d % 30 === 0) {
        stroke('red'); 
      } else {
        stroke('blue');
      }
      
      strokeWeight(1);

	circle(x, 300, d + extraSize);
    }
  }

		stroke('red');
	strokeWeight(1);
  for (let d = 10; d < 900; d += 9) {
    circle(300, 300, d);
    circle(mouseX, mouseY, d);
  }
}
