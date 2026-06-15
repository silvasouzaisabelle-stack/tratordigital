let x = 200;
let y = 200;
let speed = 3;

function setup() {
  createCanvas(500, 400);
}

function draw() {
  background(120, 200, 120);

  drawGround();
  moveTractor();
  drawTractor();

  fill(0);
  textSize(16);
  text("Use as setas para mover o trator 🚜", 10, 20);
}

function moveTractor() {
  if (keyIsDown(LEFT_ARROW)) x -= speed;
  if (keyIsDown(RIGHT_ARROW)) x += speed;
  if (keyIsDown(UP_ARROW)) y -= speed;
  if (keyIsDown(DOWN_ARROW)) y += speed;

  // trava dentro da tela (evita sair pela borda)
  x = constrain(x, 0, width - 60);
  y = constrain(y, 60, height - 80);
}

function drawGround() {
  fill(100, 180, 100);
  rect(0, height - 60, width, 60);
}

function drawTractor() {
  // rodas
  fill(0);
  ellipse(x + 10, y + 40, 20);
  ellipse(x + 50, y + 40, 20);

  // corpo
  fill(200, 0, 0);
  rect(x, y, 60, 30);

  // cabine
  fill(150, 0, 0);
  rect(x + 35, y - 20, 25, 20);

  // janela
  fill(255);
  rect(x + 40, y - 15, 10, 10);
}