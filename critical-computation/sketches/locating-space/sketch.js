const locatingSpace = (p) => {
  p.setup = () => {
    const canvas = p.createCanvas(400, 400);
    canvas.parent("sketch-locating-space");
    p.pixelDensity(3);
    p.noStroke();
    p.describe(
      "A dim room with a shelf of colorful books, a desk, a chair, a hanging lamp, and climbing vines."
    );
    p.noLoop();
  };

  p.draw = () => {
    p.background(20, 25, 35);
    p.noStroke();

    p.fill(35, 45, 60);
    p.quad(0, 400, 100, 240, 300, 240, 400, 400);

    p.fill(70, 50, 35);
    p.rect(100, 80, 200, 160);

    p.fill(50, 35, 25);
    p.rect(130, 110, 140, 50);
    p.rect(130, 170, 140, 50);

    p.push();
    p.fill("beige");
    p.rect(134, 131, 11, 30);
    p.fill("grey");
    p.rect(146, 128, 13, 33);
    p.fill("yellow");
    p.rect(160, 130, 12, 31);
    p.fill("green");
    p.rect(173, 126, 14, 35);
    p.fill("maroon");
    p.rect(188, 131, 11, 30);
    p.fill("orange");
    p.rect(200, 129, 13, 32);
    p.fill("skyblue");
    p.rect(214, 127, 12, 34);
    p.fill("purple");
    p.rect(227, 130, 14, 31);
    p.fill("red");
    p.rect(242, 129, 11, 32);
    p.fill("brown");
    p.rect(254, 128, 12, 33);
    p.pop();

    p.push();
    p.fill("red");
    p.rect(134, 191, 12, 30);
    p.fill("yellow");
    p.rect(147, 189, 13, 32);
    p.fill("blue");
    p.rect(161, 192, 11, 29);
    p.fill("beige");
    p.rect(173, 188, 14, 33);
    p.fill("green");
    p.rect(188, 191, 12, 30);
    p.fill("grey");
    p.rect(201, 190, 13, 31);
    p.fill("maroon");
    p.rect(215, 192, 11, 29);
    p.fill("orange");
    p.rect(227, 188, 14, 33);
    p.fill("purple");
    p.rect(242, 190, 12, 31);
    p.fill("navy");
    p.rect(255, 189, 11, 32);
    p.pop();

    p.push();
    p.translate(160, 170);
    p.fill(0);
    p.rect(-1, -90, 2, 93);

    p.fill(210, 160, 60);
    p.ellipse(0, 12, 32, 18);
    p.blendMode(p.ADD);
    p.fill(255, 180, 50, 45);
    p.ellipse(0, 12, 110, 110);
    p.fill(255, 220, 100, 90);
    p.ellipse(0, 12, 50, 50);
    p.blendMode(p.BLEND);

    p.fill(255, 200, 90, 25);
    p.quad(-20, 12, 20, 12, 90, 90, -90, 90);
    p.blendMode(p.BLEND);
    p.pop();

    p.push();
    p.translate(200, 290);
    p.fill(90, 65, 45);
    p.rect(7, -25, 10, 45, 6);
    p.fill(100, 75, 50);
    p.rect(-18, 20, 36, 10, 3);
    p.rect(-14, 30, 6, 35);
    p.rect(8, 30, 6, 35);
    p.pop();

    p.push();
    p.translate(60, 244);
    p.fill(65, 45, 30);
    p.rect(0, 76, 8, 30);
    p.rect(90, 76, 8, 30);
    p.rect(120, 0, 8, 50);
    p.quad(47, 0, 126, 0, 96, 76, 0, 76);
    p.pop();

    p.push();
    p.translate(140, 82);
    p.fill(45, 85, 40);
    p.rect(-2, 0, 4, 90);
    p.rect(-2, 20, -14, 3);
    p.rect(-2, 45, 16, 3);
    p.rect(-2, 68, -14, 3);

    p.fill(70, 130, 60);
    p.ellipse(0, 8, 13, 7);
    p.ellipse(-14, 22, 12, 7);
    p.ellipse(14, 47, 12, 7);
    p.ellipse(-14, 70, 12, 7);
    p.ellipse(2, 40, 13, 8);
    p.ellipse(-6, 85, 13, 8);
    p.ellipse(6, 90, 11, 6);
    p.ellipse(0, 60, 11, 6);
    p.pop();

    p.push();
    p.translate(258, 82);
    p.rect(-2, 0, 4, 85);
    p.rect(-2, 18, 14, 3);
    p.rect(-2, 42, -16, 3);
    p.rect(-2, 65, 14, 3);

    p.fill(70, 130, 60);
    p.ellipse(0, 8, 13, 7);
    p.ellipse(14, 20, 12, 7);
    p.ellipse(-14, 44, 12, 7);
    p.ellipse(14, 67, 12, 7);
    p.ellipse(-2, 38, 13, 8);
    p.ellipse(6, 80, 13, 8);
    p.ellipse(-6, 85, 11, 6);
    p.ellipse(0, 58, 11, 6);
    p.pop();
  };
};

new p5(locatingSpace);
