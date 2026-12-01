function setup() {
  createCanvas(600, 600);
  

  // Create an Audio input
  mic = new p5.AudioIn();

  // start the Audio Input.
  // By default, it does not .connect() (to the computer speakers)
  mic.start();
}



  // Get the overall volume (between 0 and 1.0)
  let vol = mic.getLevel();
  fill(127);
  stroke(0);

  // Draw an ellipse with height based on volume
  let h = map(vol, 0, 1, height, 0);
  ellipse(width / 2, h - 25, 50, 50);


function draw() {
  background(0,0,200);// fons de pantalla, gris si te un número entre 0 i 255 zero es negre i 255 es blanc, i qualsevol numero entre 0 i 255 será gris. Si tenim números el primer número el primer número es vermelor o R (red), el segon número és la verdor o G de green i el tercer número és la blavor o B de blue. Els colors RGB permeten contriur setze millions de colors diferents (255X255)
  fill(243,217,155)//Funciona como el background amb rgb
ellipse(300,200,300,400)// El primer número entre párentesis és la posoco x del centre, el segon número és la posicío y alçada del centre del el·lipse, el tercer número és la amplada i el quart número é la alçada del el·lipse
  fill(255,255,250)
ellipse(230,140,50,30)
  fill(222,104,26)
ellipse(230,140,30,30)
  fill(255,255,255)
ellipse(370,140,50,30)
  fill(222,104,26)
ellipse(370,140,30,30)
  fill(252,98,98)
arc(300,280,200,200,0,PI)//Funciona como el el·lipse els primers
  fill(0)
triangle(300,200,300,200,350,270)
arc(250,120,100,20,20,PI)
arc(390,110,100,20,20,PI)
  fill(5,0,0)
ellipse(230,140,10,10)
ellipse(370,140,10,10)
  fill(255)
ellipse(365,135,5,5)
ellipse(225,135,5,5)}
