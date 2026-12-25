let scene = 0, player, money = 20, shake = 0, flash = 0, sunsetImg, windowScroll = 0;
let lines = [], lineIndex = 0, talking = false, askingChoice = false;
let introDone = false, ratsSpawned = false, mapRead = false, wrongTrainTalked = false, strangerTalked = false, strangerDone = false, attacked = false, pigeonTalked = false, sunsetDone = false;
let rats = [], stranger, pigeonGuy;

let reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

async function setup() {
  let canvas = createCanvas(600, 400);
  canvas.parent("sketch-origin-stories-and-creation-myths");
  describe("A side view game about a first subway ride in New York. A small traveler with a backpack walks from the airport to the station, reads the map, rides two trains and steps out into a sunset.");
  player = new Player(100, 330);
  try { sunsetImg = await loadImage('https://images.ctfassets.net/bht415zek091/26BKxLxPt1NsYSlbxs3AQD/796666e070d1c1258923295d31e8c47e/matt.ritchie_DSC00865-web.jpg?fit=fill&w=1200&fm=webp'); } 
  catch (e) { sunsetImg = null; }
}

function draw() {
  background(30);
  push();
  if (scene === 4 && shake > 0) { translate(random(-shake, shake), random(-shake, shake)); shake = max(0, shake - 0.5); } else shake = 0;
  
  switch (scene) {
    case 0:
      drawTitle();
      break;
    case 1:
      drawJFK();
      break;
    case 2:
      drawPlatform();
      break;
    case 3:
      drawMap();
      break;
    case 4:
      drawWrongTrain();
      break;
    case 5:
      drawRightTrain();
      break;
    case 6:
      drawSunset();
      break;
  }
  
  pop();
  if (scene === 4 && flash > 0) { noStroke(); fill(255, 40, 40, flash); rect(0, 0, width, height); flash = max(0, flash - 8); } else flash = 0;
  
  if (scene > 0 && scene < 6) drawHUD();
  if (talking) drawDialogue();
  if (askingChoice) drawChoice();
}

function keyPressed() {
  if (scene === 0) { resetGame(); scene = 1; return key !== ' '; }
  
  if (scene === 6 && sunsetDone && (key === 'r' || key === 'R')) { resetGame(); scene = 0; return; }
  
  if (askingChoice) return;
  
  if (talking && (key === 'e' || key === 'E' || key === ' ' || keyCode === ENTER)) { advanceTalk(); return false; }
  
  if (key === 'e' || key === 'E') checkInteract();
}

function mousePressed() {
  if (scene === 0) { resetGame(); scene = 1; return; }
  
  if (askingChoice) {
    if (mouseX > 145 && mouseX < 275 && mouseY > 336 && mouseY < 370) {
      money -= 1; askingChoice = false; strangerDone = true;
      startTalk(["CRACKHEAD: BLESS YOU! You're gonna do just fine in New York", "YOU: That was... nice. I think?"]);
    } else if (mouseX > 325 && mouseX < 455 && mouseY > 336 && mouseY < 370) {
      money -= 5; askingChoice = false; strangerDone = true; attacked = true;
      startTalk(["YOU: Sorry, man. I'm broke too'.", "CRACKHEAD: You selfish prick! Then maybe I take something!", "(He attacks you! You lost $5 during the fight)", "YOU: WTF..?"]);
    }
    return;
  }
  if (talking) advanceTalk();
}

function advanceTalk() {
  lineIndex++;
  if (scene === 4 && attacked && lineIndex === 2) { if (!reduceMotion) { shake = 12; flash = 160; } stranger.x -= 25; }
  if (lineIndex >= lines.length) { talking = false; onDialogueEnd(); }
}

function resetGame() {
  money = 20; shake = flash = 0; player.x = 100; player.y = 330; rats = [];
  introDone = ratsSpawned = mapRead = wrongTrainTalked = strangerTalked = strangerDone = attacked = pigeonTalked = sunsetDone = false;
}

function startTalk(newLines) { lines = newLines; lineIndex = 0; talking = true; }

function onDialogueEnd() {
  switch (scene) {
    case 3:
      mapRead = true;
      break;
    case 4:
      if (strangerTalked && !strangerDone) askingChoice = true;
      break;
    case 5:
      pigeonTalked = true;
      break;
    case 6:
      sunsetDone = true;
      break;
  }
}

function checkInteract() {
  switch (scene) {
    case 1:
      if (player.x > 430) { scene = 2; player.x = 80; }
      break;
    case 2:
      if (player.x > 460) { scene = 3; player.x = 300; }
      break;
    case 3:
      if (!mapRead) {
        startTalk(["YOU: Okay, It's just a map and I can read.", "YOU: Why's there so many colors", "YOU: The L train goes where? I'm so confused", "YOU: Whatever, I'll take a gamble"]);
      } else {
        shake = flash = 0; scene = 4; player.x = 120; stranger = new NPC(520, 330, '#6e473b', true);
      }
      break;
    case 4:
      if (strangerDone && !talking && player.x > 450) {
        shake = flash = 0; scene = 5; player.x = 80; pigeonGuy = new NPC(360, 330, 'green', false);
      }
      break;
    case 5:
      if (player.x > 450) {
        scene = 6; player.x = 120; player.y = 395;
      } else if (!pigeonTalked && dist(player.x, player.y, pigeonGuy.x, pigeonGuy.y) < 80) {
        startTalk(["PIGEON GUY: Don't mind my pet pigeon. He's pretty chill.", "YOU: How did you tame a pigeon..", "PIGEON GUY: Found him on the streets and became best buddies. Better sense of direction than me LOL.", "PIGEON: Coo."]);
      }
      break;
  }
}

function drawTitle() {
  background(15, 20, 30); textAlign(CENTER);
  fill(246, 197, 49); textSize(34); text("FIRST RIDE IN NYC", width / 2, 100);
  fill(230); textSize(16); text("A story based on my experience", width / 2, 138);
  fill(255, 240, 180); textSize(17); text("Click or Press Any Key to Start", width / 2, 315);
  fill(190); textSize(13); text("Move: Left + Right Arrows   Interact: E   Choose: Click", width / 2, 360);
}

function drawJFK() {
  background(215, 225, 230);
  fill(150, 200, 235); stroke(100); strokeWeight(4); rect(40, 50, 340, 160); noStroke();
  
  push(); translate(205, 125); rotate(-0.12);
  fill(45, 85, 145); triangle(-42, -4, -56, -24, -30, -24);
  fill(255); ellipse(0, 0, 105, 22);
  fill(45, 85, 145); rect(-44, 0, 86, 3);
  fill(60, 95, 130); arc(38, -2, 20, 12, -HALF_PI, 0);
  fill(80, 115, 150); for (let wx = -26; wx <= 24; wx += 8) rect(wx, -5, 4, 3, 1);
  pop();
  
  fill(140, 150, 160); rect(0, 280, width, 120);
  fill(70); textAlign(LEFT); textSize(16); text("WELCOME TO NEW YORK", 45, 248);
  
  fill(246, 197, 49); rect(430, 70, 135, 50, 5);
  fill(0); textSize(19); text("SUBWAY ->", 443, 102);
  
  if (!introDone) {
    introDone = true;
    startTalk(["YOU: I made it to New York.. What a tiring flight", "YOU: All I brought is my backpack, 20 dollars, and I have no idea where I'm going...", "YOU: The subway is to the right. How hard can it be?"]);
  }
  
  player.move(50, 550); player.draw();
  if (!talking && player.x > 430) drawPrompt("Press E to follow SUBWAY signs");
}

function drawPlatform() {
  background(45, 55, 60);
  
  fill(15); stroke(246, 197, 49); strokeWeight(2); rect(200, 40, 200, 45);
  noStroke(); fill(255); textAlign(CENTER); textSize(18); text("STATION", 300, 69);
  
  fill(235, 225, 205); rect(455, 110, 100, 110);
  fill(40); textSize(12); text("SUBWAY MAP", 505, 132);
  
  fill(80, 90, 95); rect(0, 280, width, 75);
  fill(235, 180, 40); rect(0, 355, width, 10);
  fill(15); rect(0, 365, width, 35);
  
  if (!ratsSpawned && player.x > 160) {
    ratsSpawned = true; rats.push(new Rat(260, 325), new Rat(410, 315));
    startTalk(["YOU: Was that a rat...", "YOU: It has red eyes! I think I'll stay away from it", "YOU: stay cool.."]);
  }
  
  player.move(40, 560); player.draw();
  for (let r of rats) { r.update(); r.draw(); }
  if (!talking && player.x > 460) drawPrompt("Press E to read subway map");
}

function drawMap() {
  background(25, 30, 35);
  
  fill(240, 232, 215); rect(30, 25, 540, 270);
  fill(30); textAlign(LEFT); textSize(16); text("NYC SUBWAY MAP", 45, 52);
  
  strokeWeight(4); noFill();
  stroke(30, 95, 190); line(60, 240, 250, 120); line(250, 120, 520, 160);
  stroke(255, 135, 40); line(60, 100, 320, 250); line(320, 250, 520, 190);
  stroke(230, 85, 75); line(90, 70, 220, 240); line(220, 240, 480, 90);
  stroke(100, 170, 120); line(70, 160, 420, 150); noStroke();
  
  fill(230, 60, 60); ellipse(280, 160, 11, 11);
  textSize(12); text("YOU ARE HERE", 292, 164);
  
  fill(20); rect(0, 305, width, 95);
  
  player.move(60, 540); player.draw();
  if (!talking) drawPrompt(!mapRead ? "Press E to study the map" : "Press E to get on the L train");
}

function drawWrongTrain() {
  drawTrainBackground(color(55, 65, 75), strangerDone && !talking);
  if (!wrongTrainTalked) {
    wrongTrainTalked = true;
    startTalk(["YOU: Made it on the L train. I'm a natural at this.", "YOU: Wait... The sign says UPTOWN. I need DOWNTOWN!", "YOU: I'm on the wrong train. I'm going to end up in Canada..."]);
  }
  
  if (wrongTrainTalked && !talking && !strangerTalked && !strangerDone && !askingChoice) {
    if (stranger.x > player.x + 65) stranger.x -= 1.5;
    else { strangerTalked = true; startTalk(["CRACKHEAD: YO. You got any change? U look like you're new around here", "CRACKHEAD: I'm tryna buy some crack"]); }
  }
  
  if (strangerDone && !talking && stranger.x < 650) stranger.x += 2;
  
  player.move(60, 500); player.draw(); stranger.draw();
  if (!talking && !askingChoice && strangerDone) drawPrompt(player.x > 450 ? "Press E to ride L train DOWNTOWN" : "Walk right to the exit doors");
}

function drawRightTrain() {
  drawTrainBackground(color(95, 85, 75), player.x > 440);
  player.move(60, 500); pigeonGuy.draw(); player.draw();
  if (!talking) {
    if (player.x > 450) drawPrompt("Press E to step outside");
    else if (!pigeonTalked && dist(player.x, player.y, pigeonGuy.x, pigeonGuy.y) < 80) drawPrompt("Press E to ask about the pigeon");
    else if (pigeonTalked) drawPrompt("Walk right to the doors");
  }
}

function drawTrainBackground(wallColor, doorOpen) {
  background(wallColor); windowScroll += 3;
  
  for (let i = 0; i < 3; i++) {
    let wx = 25 + i * 160; fill(15, 20, 25); rect(wx, 65, 135, 85, 5);
    let lightX = wx + ((windowScroll + i * 50) % 120); fill(255, 220, 140, 150); ellipse(lightX, 108, 20, 6);
  }
  
  fill(35, 40, 45); rect(0, 300, width, 100);
  
  fill(20); rect(510, 60, 75, 285);
  if (doorOpen) { fill(255, 220, 150); rect(515, 65, 65, 275); } 
  else { fill(110, 120, 130); rect(515, 65, 31, 275); rect(549, 65, 31, 275); }
}

function drawSunset() {
  if (sunsetImg) image(sunsetImg, 0, 0, width, height); else background(45, 30, 75);
  player.y = 395;
  if (!sunsetDone && !talking) startTalk(["The doors open and the sunset hits me all at once.", "Chaotic... but calm", "What a wild experience but", "YOU: I can get used to this."]);
  player.move(60, 540); player.draw();
  if (sunsetDone) {
    fill(0, 0, 0, 130); rect(110, 72, 380, 82, 8);
    textAlign(CENTER); fill(255, 245, 220); textSize(26); text('"I can get used to this."', width / 2, 110);
    textSize(15); text("Press R to play again", width / 2, 140);
  }
}

function drawHUD() {
  let names = ["", "JFK AIRPORT", "STATION", "SUBWAY MAP", "L TRAIN (UPTOWN)", "L TRAIN (DOWNTOWN)"];
  fill(0, 0, 0, 180); rect(12, 12, 185, 30, 5);
  fill(255); textAlign(LEFT); textSize(13); text(names[scene], 22, 32);
  
  fill(0, 0, 0, 180); rect(width - 84, 12, 72, 30, 5);
  fill(246, 197, 49); textAlign(CENTER); textSize(15); text("$" + money, width - 48, 32);
}

function drawDialogue() {
  fill(10, 12, 18, 235); stroke(255, 255, 255, 70); strokeWeight(1); rect(20, 288, 560, 98, 8); noStroke();
  fill(245, 240, 225); textAlign(LEFT); textSize(16); text(lines[lineIndex], 38, 318, 524, 60);
  fill(200); textAlign(RIGHT); textSize(12); text("Press E or Click", 562, 376);
}

function drawChoice() {
  fill(10, 12, 18, 240); stroke(246, 197, 49); strokeWeight(1); rect(90, 290, 420, 95, 8); noStroke();
  fill(240); textAlign(CENTER); textSize(15); text("Give him $1?", width / 2, 320);
  
  let hoverYes = mouseX > 145 && mouseX < 275 && mouseY > 336 && mouseY < 370;
  let hoverNo = mouseX > 325 && mouseX < 455 && mouseY > 336 && mouseY < 370;
  
  fill(hoverYes ? color(255, 220, 100) : color(246, 197, 49)); rect(145, 336, 130, 34, 5);
  fill(hoverNo ? color(255, 220, 100) : color(246, 197, 49)); rect(325, 336, 130, 34, 5);
  fill(0); textSize(14); text("Give $1", 210, 358); text("Refuse", 390, 358);
}

function drawPrompt(msg) {
  fill(0, 0, 0, 210); rect(140, 360, 320, 28, 5);
  fill(246, 197, 49); textAlign(CENTER); textSize(13); text(msg, width / 2, 379);
}

class Player {
  constructor(x, y) { this.x = x; this.y = y; this.speed = 3; this.dir = 1; this.moving = false; this.walk = 0; }
  move(minX, maxX) {
    this.moving = false; if (talking || askingChoice) return;
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) { this.x -= this.speed; this.dir = -1; this.moving = true; }
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) { this.x += this.speed; this.dir = 1; this.moving = true; }
    if (this.moving) this.walk += 0.3; else this.walk = 0;
    this.x = constrain(this.x, minX, maxX);
  }
  draw() {
    let swing = this.moving ? sin(this.walk) * 6 : 0;
    push(); translate(this.x, this.y); scale(this.dir, 1);
    stroke(45, 85, 165); strokeWeight(4); line(-4, -15, -4 + swing, 0); line(4, -15, 4 - swing, 0);
    noStroke(); fill(70, 105, 140); rect(-14, -40, 7, 18, 2);
    fill(245); rect(-9, -44, 18, 29, 4); fill(235, 185, 145); ellipse(0, -53, 16, 16);
    fill(15); arc(0, -55, 17, 12, PI, TWO_PI); fill(20); ellipse(3, -52, 2.5, 2.5);
    pop();
  }
}

class NPC {
  constructor(x, y, shirtColor, hasCup) { this.x = x; this.y = y; this.shirtColor = shirtColor; this.hasCup = hasCup; }
  draw() {
    push(); translate(this.x, this.y);
    stroke(35); strokeWeight(4); line(-4, -15, -4, 0); line(4, -15, 4, 0);
    noStroke(); fill(this.shirtColor); rect(-9, -44, 18, 29, 4);
    fill(195, 145, 110); ellipse(0, -53, 16, 16); fill(20); ellipse(-3, -52, 2.5, 2.5); ellipse(3, -52, 2.5, 2.5);
    if (this.hasCup) { fill(200); rect(-16, -28, 8, 10); } 
    else { fill(130, 140, 150); ellipse(-7, -48, 14, 9); ellipse(-12, -53, 7, 7); fill(230, 160, 60); triangle(-15, -53, -19, -52, -15, -51); }
    pop();
  }
}

class Rat {
  constructor(x, y) { this.x = x; this.y = y; this.dir = 1; this.speed = 5; }
  update() { this.x += this.dir * this.speed; if (this.x > 540) this.dir = -1; if (this.x < 60) this.dir = 1; }
  draw() {
    push(); translate(this.x, this.y); scale(this.dir, 1);
    stroke(110, 90, 85); strokeWeight(2); line(-10, -4, -22, -8);
    noStroke(); fill(80, 70, 68); ellipse(0, -5, 20, 10); ellipse(9, -6, 9, 7); fill(255, 50, 50); ellipse(11, -7, 3, 3);
    pop();
  }
}