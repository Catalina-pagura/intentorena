let img1, img2, img3, img4;

// botón pantalla 1 (scroll a pantalla 2)
let btn = { x: 0, y: 0, w: 0, h: 0 };
// botón pantalla 4 (link a Form)
let btnRSVP = { x: 0, y: 0, w: 0, h: 0 };
const RSVP_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdxJdOVFS2ySXAHbQ5jrQ6D1TlPQTsllUOAlMfwTwukUeCCnA/viewform";

// ⏰ FECHA OBJETIVO (21/11 20:00 hs)
function buildTargetDate() {
  const now = new Date();
  const year = now.getFullYear();
  const target = new Date(year, 10, 21, 20, 0, 0); // mes 10 = nov
  return (target.getTime() <= now.getTime())
    ? new Date(year + 1, 10, 21, 20, 0, 0)
    : target;
}
let targetDate = buildTargetDate();

function preload() {
  img1 = loadImage("fotos/rena1.png");
  img2 = loadImage("fotos/rena2.png");
  img3 = loadImage("fotos/rena3.png");
  img4 = loadImage("fotos/rena4.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight * 4); // 4 pantallas
  calcularBotones();
  frameRate(1);
}

function draw() {
  background(255);

  // ---------- Pantalla 1: imagen + botón ----------
  image(img1, 0, 0, width, windowHeight);

  dibujarBoton(btn, 'Click para empezar');

  // ---------- Pantalla 2: imagen + countdown ----------
  image(img2, 0, windowHeight, width, windowHeight);
  drawCountdown(windowHeight);

  // ---------- Pantalla 3 ----------
  image(img3, 0, windowHeight * 2, width, windowHeight);

  // ---------- Pantalla 4 ----------
  image(img4, 0, windowHeight * 3, width, windowHeight);
  dibujarBoton(btnRSVP, 'Confirmar asistencia');
}

// —— dibuja un botón “pastel” reutilizable ——
function dibujarBoton(b, label) {
  push();
  drawingContext.shadowColor = 'rgba(0,0,0,0.15)';
  drawingContext.shadowBlur = 12;
  drawingContext.shadowOffsetY = 2;
  stroke('#d8c2b8');
  strokeWeight(2);
  fill('#f6ede9');
  rect(b.x, b.y, b.w, b.h, b.h / 2);
  pop();

  noStroke();
  fill('#7a5d67');
  textAlign(CENTER, CENTER);
  textSize(constrain(round(width * 0.055), 18, 26));
  textFont('Georgia');
  text(label, b.x + b.w / 2, b.y + b.h / 2);
}

// —— countdown en pantalla 2 ——
function drawCountdown(yOffset) {
  const now = new Date();
  let diffMs = targetDate.getTime() - now.getTime();

  textAlign(CENTER, TOP);
  textFont('Georgia');

  if (diffMs <= 0) {
    fill('#7a5d67');
    textSize(constrain(round(width * 0.07), 20, 40));
    text('¡Hoy es el gran día!', width / 2, yOffset + 200);
    return;
  }

  const secTotal = Math.floor(diffMs / 1000);
  const days    = Math.floor(secTotal / 86400);
  const hours   = Math.floor((secTotal % 86400) / 3600);
  const minutes = Math.floor((secTotal % 3600) / 60);
  const seconds = secTotal % 60;

  // números
  textSize(constrain(round(width * 0.1), 24, 48));
  fill('#7a5d67');
  const baseY = yOffset + 200;
  text(`${pad(days)} : ${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`, width / 2, baseY);

  // etiquetas
  textSize(constrain(round(width * 0.04), 12, 18));
  fill('#a38593');
  text('DÍAS          HORAS          MINS          SEGS', width / 2, baseY + 34);
}

// —— interacción —— 
function mousePressed() {
  // botón 1: ir a pantalla 2
  if (hit(btn, mouseX, mouseY)) {
    window.scrollTo({ top: windowHeight, behavior: 'smooth' });
  }
  // botón RSVP: abrir Form
  if (hit(btnRSVP, mouseX, mouseY)) {
    window.open(RSVP_URL, "_blank");
  }
}

function mouseMoved() {
  // cambia cursor cuando está sobre algún botón
  if (hit(btn, mouseX, mouseY) || hit(btnRSVP, mouseX, mouseY)) {
    cursor('pointer');
  } else {
    cursor('default');
  }
}

// —— helpers/layout ——
function hit(b, x, y) {
  return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h;
}

function calcularBotones() {
  // botón pantalla 1
  btn.w = min(width * 0.8, 360);
  btn.h = 56;
  btn.x = (width - btn.w) / 2;
  btn.y = windowHeight * 0.64;

  // botón pantalla 4 — centrado y un poco sobre el “ramo”
  btnRSVP.w = min(width * 0.82, 380);
  btnRSVP.h = 56;
  btnRSVP.x = (width - btnRSVP.w) / 2;
  btnRSVP.y = windowHeight * 3 + windowHeight * 0.48; // ajustá este % si lo querés más arriba/abajo
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight * 4);
  calcularBotones();
  targetDate = buildTargetDate();
}

function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}