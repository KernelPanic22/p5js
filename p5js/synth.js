let xy; // XYscope.js instance

function setup() {
  let div = createDiv();
  div.id("header-shader");

  let canvas = createAdaptiveCanvas(windowWidth, windowHeight);
  canvas.parent("header-shader");

  xy = new XYscope(this); // set instance
  xy.canvas(); // resize canvas/scope to full height, centered
  xy2 = new XYscope(this, xy.outXY); // optional dup for additive-synth
}

function draw() {
  clear();
  xy.drawXY();
  xy.drawXY({ gui: 0 }); // draw virtual scope
  xy.clearWaves(); // clear shapes buffer (like clear/background)
  xy.circle(width / 2, height / 2, 100); // add to shapes buffer
  xy.buildWaves(); // build waves from shapes buffer
}

function mousePressed() {
  xy.resume(); // user click required for sound in browser
}
