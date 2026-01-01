let video;
let displaceColors;

let displaceColorsSrc = `
precision highp float;

uniform sampler2D tex0;
varying vec2 vTexCoord;

vec2 zoom(vec2 coord, float amount) {
  vec2 relativeToCenter = coord - 0.2;
  relativeToCenter /= amount; // Zoom in
  return relativeToCenter + 0.2; // Put back into absolute coordinates
}

void main() {
  // Get each color channel using coordinates with different amounts
  // of zooms to displace the colors slightly
  vec4 color = vec4(
    texture2D(tex0, vTexCoord).r,
    texture2D(tex0, zoom(vTexCoord, 2.14)).g,
    texture2D(tex0, zoom(vTexCoord, 3.04)).b,
    texture2D(tex0, vTexCoord).a
  );

  color.rgb *= 0.8;

  float contrast = 0.98765; 
  color.rgb = (color.rgb - 0.5) * contrast + 0.5;
  
  gl_FragColor = color;
}
`;

function setup() {
  let bgDiv = createDiv();
  bgDiv.id("background-shader");

  let canvas = createAdaptiveCanvas(windowWidth, windowHeight);
  canvas.parent("background-shader");

  // video = createVideo(
  //   "https://upload.wikimedia.org/wikipedia/commons/d/d2/DiagonalCrosswalkYongeDundas.webm"
  // );
  video = createVideo(
    "https://upload.wikimedia.org/wikipedia/commons/7/74/La_Brugeoise_-_Buenos_Aires_Subway_-_A_line.webm"
  );
  video.volume(0);
  video.speed(1.5);
  video.hide();
  video.loop();

  // video2 = createVideo(
  //   "https://upload.wikimedia.org/wikipedia/commons/c/ce/Osvaldo_Bayer_Timonel.webm"
  // );
  // video2.volume(0);
  // video2.hide();
  // video2.loop();

  estacionTren = loadImage("assets/jcp.jpg");
  plazaJCP = loadImage("assets/plazajcp.jpg");

  displaceColors = createFilterShader(displaceColorsSrc);

  describe("weird shit playing in the background");
}
function draw() {
  background(255);
  push();
  imageMode(CENTER);
  scale(-1, 1);
  image(video, 0, 0, width, height, 0, 0, video.width, video.height, COVER);
  pop();

  push();
  rotate(0.2);
  image(estacionTren, 0, 0);
  pop();

  // push();
  // imageMode(CENTER);
  // image(plazaJCP, 20, 20);
  // pop();

  // Top left corner image
  push();
  imageMode(CORNER);
  image(estacionTren, 10, 10);
  pop();

  filter(displaceColors);

  // image(
  //   video2,
  //   0,
  //   0,
  //   width / 2,
  //   height / 2,
  //   0,
  //   0,
  //   video2.width,
  //   video2.height,
  //   COVER
  // );
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
