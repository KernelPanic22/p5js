let tm;

function setup() {
  let header = select("#header");
  let headerWidth = header.elt.offsetWidth;
  let headerHeight = header.elt.offsetHeight;

  let canvas = createCanvas(headerWidth, headerHeight, WEBGL);

  // Initialize textmode.js with the p5.js canvas
  tm = textmode.create({ canvas: canvas.canvas, overlay: true, fontSize: 16 });

  tm.setup(() => {
    // Configure overlay settings
    tm.overlay
      .characters(" .:-=+*#%@") // Character set for brightness mapping
      .cellColorMode("fixed") // Use fixed cell color
      .cellColor(0, 0, 0) // Black cell background
      .charColorMode("sampled") // Sample character color from image
      .background(0, 0, 0, 255); // Black background for transparent pixels
  });

  tm.draw(() => {
    tm.background(0);
    tm.image(tm.overlay, tm.grid.cols, tm.grid.rows);
  });

  canvas.parent(header);
  canvas.style("position", "absolute");
  canvas.style("top", "0");
  canvas.style("left", "0");
  canvas.style("z-index", "-1");
  canvas.style("pointer-events", "none");
}

function draw() {
  clear();
  push();
  translate(headerWidth / 2, headerHeight / 2);
  fill(255);
  rotateX(radians(frameCount * 3));
  rotateZ(radians(frameCount));
  directionalLight(255, 255, 255, 0, 0, -1);
  box(100, 50, 50);
  pop();
}

function windowResized() {
  let header = select("#header");
  let headerWidth = header.elt.offsetWidth;
  let headerHeight = header.elt.offsetHeight;
  resizeCanvas(headerWidth, headerHeight);
}
