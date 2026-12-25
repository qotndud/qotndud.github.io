let days = ["Thu 10/15", "Fri 10/16", "Sat 10/17", "Sun 10/18", "Mon 10/19", "Tue 10/20", "Wed 10/21"];
let activities = ["doomscrolling", "work/study", "eating", "drinking", "gaming"]
let actColors = ["green", "purple", "orange", "blue", "brown"];

let sleep = [
	{hours: 6.5, quality: 3, energy: 2, activity: 0},
	{hours: 5.0, quality: 2, energy: 1, activity: 3},
	{hours: 8.5, quality: 5, energy: 5, activity: 2},
	{hours: 9.0, quality: 4, energy: 3, activity: 1},
	{hours: 7.0, quality: 3, energy: 3, activity: 4},
	{hours: 5.5, quality: 2, energy: 2, activity: 3},
	{hours: 7.5, quality: 3, energy: 4, activity: 1},
	
]

function setup() {
	let canvas = createCanvas(600, 600);
	canvas.parent("sketch-data-portrait");
	describe("A chart of one week of sleep. Each row is a day, with a red bar for hours slept, yellow squares for energy and a colored square for the activity before bed.");
	angleMode(DEGREES);

	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		frameRate(6);
	}
}

function draw() {
	background(22, 20, 32);
	noStroke();

	fill(240);
	textSize(18);
	text ("Data Portrait of my Sleep", 25, 35);

	fill(180);
  textSize(12);
  text("Sleep Hours & Quality", 120, 90);
  text("Energy Level", 320, 90);
  text("Before Bed", 460, 90);

	
for (let d = 0; d < sleep.length; d++) {
		let y = 110 + d * 60;
		let entry = sleep[d];

		let isHovered = mouseY > y - 25 && mouseY < y + 25 && mouseX > 15 && mouseX < 585;

		if (isHovered) {
			fill(255, 255, 255, 20);
			rect(15, y - 20, 570, 40, 6);
		}

		fill(isHovered ? 255 : 200);
		textSize(11);
		textAlign(LEFT, CENTER);
		text(days[d], 25, y);

	let pulse = sin(frameCount * 1 + d * 30) * 3;
	let barWidth = map(entry.hours, 1, 10, 30, 140) + pulse;
	let alphaVal = map(entry.quality, 1, 5, 80, 255);
		
	fill(255, 0, 0, alphaVal);
   rect(120, y - 8, barWidth, 16, 8);
		fill(240);
    textSize(10);
    text(entry.hours + "h", 125 + barWidth, y);

	for (let e = 0; e < entry.energy; e++) {
			fill("yellow");
			rect(320 + e * 14, y - 4, 8, 8);
	}

		fill(actColors[entry.activity]);
		rect(460, y - 8, 15, 15);
		
		fill(180);
		textSize(10);
		text(activities[entry.activity], 485, y);

	if (isHovered) {
			fill(0, 200);
			rect(mouseX + 10, mouseY - 25, 130, 24, 4);
			fill(255);
			textSize(10);
			textAlign(LEFT, CENTER);
			text(`Quality: ${entry.quality}/5
   Energy: ${entry.energy}/5`, mouseX + 16, mouseY - 13);
	}
}
}