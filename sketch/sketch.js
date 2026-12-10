// NEXT DOOR - step 5: scenes, typography and sound

// Values to play with
let columns = 9;
let rows = 5;
let apartmentWidth = 60;
let apartmentHeight = 70;
let gap = 25;
let warmSpeed = 0.03; // small = slow, big = fast
let threadHang = 30;  // how much a thread hangs down
let fadeSeconds = 60; // how long a connection lives without care
let sunriseSpeed = 0.0015; // how fast the night becomes sunrise at the end
let fontName = "Lora";     // Google Font, loaded in index.html
let notes = [262, 294, 330, 392, 440]; // soft notes (Hz) for a new connection
let noteVolume = 0.15;     // 0 = silent, 1 = loudest

// Which part of the piece we are in: "start", "play" or "end"
let scene = "start";

// 0 = night, 1 = sunrise (only grows in the end scene)
let sunrise = 0;

// Sound: one oscillator (the note) and one envelope (its volume shape)
let oscillator;
let envelope;

// All the apartments are stored here
let apartments = [];

// Every connection is two apartments and a strength:
// { a: ..., b: ..., strength: 1 }   1 = new, 0 = forgotten
let connections = [];

// The apartment we started dragging from (null = not dragging)
let grabbing = null;

function setup() {
  createCanvas(900, 600);
  colorMode(HSB, 360, 100, 100, 100);
  textFont(fontName);
  textAlign(CENTER, CENTER);
  createApartments();
  setupSound();
}

function draw() {
  if (scene == "start") {
    drawStartScene();
  } else if (scene == "play") {
    drawPlayScene();
  } else if (scene == "end") {
    drawEndScene();
  }
}

// ---------- SCENES ----------

// The building at night, the title and one instruction
function drawStartScene() {
  drawSky();
  drawBuilding();
  drawApartments();
  cursor(ARROW);

  // Title in the sky, above the building
  fill(40, 15, 100);
  textSize(34);
  text("Next Door", width / 2, 25);

  // Instruction at the bottom, under the windows
  fill(40, 15, 100, 75);
  textSize(18);
  text("Drag from one window to another", width / 2, 570);
}

// The piece itself (this is all the old draw() code)
function drawPlayScene() {
  drawSky();
  drawBuilding();

  fadeConnections();
  warmConnectedPeople();
  drawApartments();

  drawConnections();
  drawDragging();
  drawMouseOver();

  if (everyoneHasAConnection()) {
    scene = "end";
  }
}

// Nobody is alone: no fading, warm windows, sunrise, last sentence
function drawEndScene() {
  // sunrise grows a little every frame, but never above 1
  sunrise = min(sunrise + sunriseSpeed, 1);

  drawSky();
  drawBuilding();

  // Everybody stays warm (fadeConnections() is not called here)
  for (let i = 0; i < apartments.length; i++) {
    apartments[i].targetWarmth = 1;
  }
  drawApartments();
  drawConnections();

  // The sentence becomes visible together with the sunrise
  fill(40, 15, 100, sunrise * 100);
  textSize(24);
  textStyle(ITALIC);
  text("They were always next door.", width / 2, 570);
  textStyle(NORMAL);

  // Hand cursor only when a click can restart
  if (sunrise >= 1) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

// Back to the beginning: night sky, cold windows, no connections
function restart() {
  connections = [];
  apartments = [];
  createApartments();
  sunrise = 0;
  grabbing = null;
  scene = "start";
}

// ---------- MOUSE ----------

function mousePressed() {
  if (scene == "start") {
    // First click: allow sound, then start the piece (no drag here)
    userStartAudio();
    scene = "play";
  } else if (scene == "play") {
    // Start dragging: remember which window we pressed
    grabbing = findApartmentUnderMouse();
  } else if (scene == "end") {
    // Only restart when the sentence is fully visible
    if (sunrise >= 1) {
      restart();
    }
  }
}

// Stop dragging: if we are over a different window, connect the two
function mouseReleased() {
  let other = findApartmentUnderMouse();

  if (grabbing != null && other != null && other != grabbing) {
    connect(grabbing, other);
  }

  grabbing = null;
}

// Gives back the window under the mouse, or null if there is none
function findApartmentUnderMouse() {
  for (let i = 0; i < apartments.length; i++) {
    if (apartments[i].isMouseOver()) {
      return apartments[i];
    }
  }
  return null;
}

// ---------- CONNECTIONS ----------

function connect(a, b) {
  let oldConnection = findConnection(a, b);

  if (oldConnection != null) {
    oldConnection.strength = 1; // care for it: strong again
  } else {
    connections.push({ a: a, b: b, strength: 1 });
  }

  playNote();
}

// true if this apartment is part of at least one connection
function hasConnection(apartment) {
  for (let i = 0; i < connections.length; i++) {
    let c = connections[i];
    if (c.a == apartment || c.b == apartment) {
      return true;
    }
  }
  return false;
}

// true if every apartment has at least one connection
function everyoneHasAConnection() {
  for (let i = 0; i < apartments.length; i++) {
    if (hasConnection(apartments[i]) == false) {
      return false; // one person is still alone
    }
  }
  return true;
}

// Gives back the connection between two people, or null
function findConnection(a, b) {
  for (let i = 0; i < connections.length; i++) {
    let c = connections[i];
    // a-b and b-a are the same connection
    if ((c.a == a && c.b == b) || (c.a == b && c.b == a)) {
      return c;
    }
  }
  return null;
}

// Every frame, each connection gets a little weaker
function fadeConnections() {
  let i = 0;

  while (i < connections.length) {
    connections[i].strength -= 1 / (fadeSeconds * 60); // 60 frames per second

    if (connections[i].strength <= 0) {
      connections.splice(i, 1); // remove it, the next one moves to place i
    } else {
      i++;
    }
  }
}

// A person is as warm as their strongest connection
function warmConnectedPeople() {
  // First, everybody is cold
  for (let i = 0; i < apartments.length; i++) {
    apartments[i].targetWarmth = 0;
  }

  // Then, every connection warms its two people
  for (let i = 0; i < connections.length; i++) {
    let c = connections[i];
    c.a.targetWarmth = max(c.a.targetWarmth, c.strength);
    c.b.targetWarmth = max(c.b.targetWarmth, c.strength);
  }
}

function drawConnections() {
  for (let i = 0; i < connections.length; i++) {
    let c = connections[i];
    drawThread(c.a.personX, c.a.personY, c.b.personX, c.b.personY, c.strength);
  }
}

// While dragging, the thread follows the mouse
function drawDragging() {
  if (grabbing != null) {
    drawThread(grabbing.personX, grabbing.personY, mouseX, mouseY, 1);
  }
}

// A thread of light that hangs down a little in the middle
// Weak threads are more transparent
function drawThread(x1, y1, x2, y2, strength) {
  noFill();

  // Wide and transparent = glow
  stroke(40, 60, 100, strength * 20);
  strokeWeight(8);
  bezier(x1, y1, x1, y1 + threadHang, x2, y2 + threadHang, x2, y2);

  // Thin and bright = the thread
  stroke(45, 35, 100, strength * 100);
  strokeWeight(2);
  bezier(x1, y1, x1, y1 + threadHang, x2, y2 + threadHang, x2, y2);

  noStroke();
}

// Hand cursor and outline on the window under the mouse
function drawMouseOver() {
  let apartment = findApartmentUnderMouse();

  if (apartment != null) {
    cursor(HAND);
    apartment.displayOutline();
  } else {
    cursor(ARROW);
  }
}

// ---------- BUILDING ----------

// Nested loop: for every row, go through every column
function createApartments() {
  // Empty space on the left, so the grid is centred
  let gridWidth = columns * apartmentWidth + (columns - 1) * gap;
  let startX = (width - gridWidth) / 2;
  let startY = 90;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      let x = startX + col * (apartmentWidth + gap);
      let y = startY + row * (apartmentHeight + gap);
      apartments.push(new Apartment(x, y, apartmentWidth, apartmentHeight));
    }
  }
}

// Update and draw every apartment
function drawApartments() {
  for (let i = 0; i < apartments.length; i++) {
    apartments[i].update();
    apartments[i].display();
  }
}

// Gradient: one line per pixel, a little brighter each time
// lerp() mixes the night colour and the sunrise colour:
// sunrise = 0 gives night, sunrise = 1 gives sunrise
function drawSky() {
  strokeWeight(1);
  for (let y = 0; y < height; y++) {
    // Night: dark blue
    let nightLight = map(y, 0, height, 6, 30);

    // Sunrise: blue at the top, orange at the bottom.
    // 385 is past 360, so the colour wheel starts again (385 = 25, orange)
    let sunriseHue = map(y, 0, height, 250, 385);
    let sunriseLight = map(y, 0, height, 55, 95);

    let hue = lerp(230, sunriseHue, sunrise) % 360;
    let lightLevel = lerp(nightLight, sunriseLight, sunrise);

    stroke(hue, 60, lightLevel);
    line(0, y, width, y);
  }
  noStroke();
}

function drawBuilding() {
  fill(230, 45, 9);
  rect(50, 50, width - 100, height - 50);
}

// ---------- SOUND ----------

// Make the oscillator and the envelope once, in setup()
function setupSound() {
  oscillator = new p5.Oscillator("sine"); // sine = the softest wave
  oscillator.amp(0);   // silent until the envelope plays it
  oscillator.start();

  envelope = new p5.Envelope();
  // attack, decay, sustain level, release (seconds, except sustain)
  envelope.setADSR(0.05, 0.6, 0, 0.5);
  envelope.setRange(noteVolume, 0); // loudest volume, quietest volume
}

// One soft note: pick a pitch, then let the envelope play it
function playNote() {
  oscillator.freq(random(notes));
  envelope.play(oscillator);
}
