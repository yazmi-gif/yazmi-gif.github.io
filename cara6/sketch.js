
let imagen;

let escalaBase;
let zoom = 1;
let zoomObjetivo = 1;

let desplazamientoX = 0;
let desplazamientoY = 0;

let entrada = 0;

function preload() {
  imagen = loadImage("pareja.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  imageMode(CENTER);
  rectMode(CENTER);

  noCursor();
}

function draw() {
  dibujarFondo();

  calcularEscala();

  actualizarZoom();
  actualizarEntrada();

  dibujarImagen();
  dibujarViñeta();
  dibujarCursor();
}

function calcularEscala() {
  escalaBase = min(
    width / imagen.width,
    height / imagen.height
  );
}

function actualizarZoom() {
  zoom = lerp(zoom, zoomObjetivo, 0.08);

  let limiteZoom = 2.5;
  zoomObjetivo = constrain(zoomObjetivo, 1, limiteZoom);

  let objetivoX = map(mouseX, 0, width, 20, -20);
  let objetivoY = map(mouseY, 0, height, 15, -15);

  desplazamientoX = lerp(
    desplazamientoX,
    objetivoX,
    0.04
  );

  desplazamientoY = lerp(
    desplazamientoY,
    objetivoY,
    0.04
  );
}

function actualizarEntrada() {
  entrada = min(entrada + 0.015, 1);
}

function dibujarFondo() {
  background(15, 15, 25);

  noStroke();

  for (let i = 0; i < height; i++) {
    let mezcla = map(i, 0, height, 0, 1);

    let colorFondo = lerpColor(
      color(15, 20, 35),
      color(5, 5, 12),
      mezcla
    );

    stroke(colorFondo);
    line(0, i, width, i);
  }
}

function dibujarImagen() {
  push();

  translate(
    width / 2 + desplazamientoX,
    height / 2 + desplazamientoY
  );

  let escalaFinal = escalaBase * zoom;

  let ancho = imagen.width * escalaFinal;
  let alto = imagen.height * escalaFinal;

  // Entrada con zoom suave
  let escalaEntrada = lerp(0.92, 1, entrada);

  scale(escalaEntrada);

  tint(255, entrada * 255);

  image(
    imagen,
    0,
    0,
    ancho,
    alto
  );

  noTint();

  pop();
}

function dibujarViñeta() {
  noFill();

  for (let i = 0; i < 12; i++) {
    let alpha = map(i, 0, 11, 0, 12);

    stroke(0, 0, 0, alpha);
    strokeWeight(25);

    rect(
      width / 2,
      height / 2,
      width + i * 20,
      height + i * 20
    );
  }
}

function dibujarCursor() {
  push();

  translate(mouseX, mouseY);

  noFill();
  stroke(255, 220, 220, 180);
  strokeWeight(1.5);

  ellipse(0, 0, 18, 18);

  line(-12, 0, -5, 0);
  line(5, 0, 12, 0);

  line(0, -12, 0, -5);
  line(0, 5, 0, 12);

  pop();
}

function mouseWheel(event) {
  zoomObjetivo += event.delta * -0.001;

  zoomObjetivo = constrain(
    zoomObjetivo,
    1,
    2.5
  );

  return false;
}

function keyPressed() {
  if (key === "r" || key === "R") {
    zoomObjetivo = 1;

    desplazamientoX = 0;
    desplazamientoY = 0;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  calcularEscala();
}
