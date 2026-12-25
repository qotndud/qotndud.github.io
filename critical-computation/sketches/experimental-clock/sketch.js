let cities = [
  { name: "Seoul", zone: "Asia/Seoul" },
  { name: "Tokyo", zone: "Asia/Tokyo" },
  { name: "Shanghai", zone: "Asia/Shanghai" },
  { name: "Vancouver", zone: "America/Vancouver" },
  { name: "NYC", zone: "America/New_York" }
];

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-experimental-clock");
  describe("Five gray rings on black, one each for Seoul, Tokyo, Shanghai, Vancouver and New York. A white dot on each ring shows the time of day in that city.");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    frameRate(6);
  }
}

function draw() {
  background(10);
  translate(width / 2, height / 2);

  let m = minute();
  let s = second();

  let colonVisible = millis() % 1000 < 500;
  let colon = "";
	if (colonVisible) {
    colon = ":";
  } else {
    colon = " ";
  }
  let minuteText = "";
  if (m < 10) {
    minuteText = "0" + m;
  } else {
    minuteText = "" + m;
  }
  for (let i = 0; i < cities.length; i++) {
    let city = cities[i];
    let cityHour = Number(new Date().toLocaleString("en-US", { timeZone: city.zone, hour: "numeric", hourCycle: "h23" }));
    let radius = 65 + i * 50;

    noFill();
    stroke(60);
    strokeWeight(2);
    circle(0, 0, radius * 2);

    let secondsToday = cityHour * 3600 + m * 60 + s;
    let angle = map(secondsToday, 0, 86400, 0, TWO_PI);
    angle = angle - HALF_PI;
    let dotX = cos(angle) * radius;
    let dotY = sin(angle) * radius;

    noStroke();
    fill(255);
    circle(dotX, dotY, 12);

    let textX = cos(angle) * (radius + 15);
    let textY = sin(angle) * (radius + 15);
    if (textX > 150) {
      textAlign(LEFT, CENTER); 
    } else if (textX < -150) {
      textAlign(RIGHT, CENTER);
    } else {
      textAlign(CENTER, CENTER);
    }

    fill(255);
    textSize(11);

    let labelWidth = textWidth(city.name + " (" + cityHour + ":" + minuteText + ")");
    if (textX > 150 && textX + labelWidth > width / 2) {
      textAlign(RIGHT, CENTER);
      textX = cos(angle) * (radius - 15);
    } else if (textX < -150 && textX - labelWidth < -width / 2) {
      textAlign(LEFT, CENTER);
      textX = cos(angle) * (radius - 15);
    }

    text(city.name + " (" + cityHour + colon + minuteText + ")", textX, textY);
  }
}