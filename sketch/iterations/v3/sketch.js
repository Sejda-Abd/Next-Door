// NEXT DOOR - step 3: drag between two windows to connect them

// Values to play with
let columns = 9;
let rows = 5;
let apartmentWidth = 60;
let apartmentHeight = 70;
let gap = 25;
let warmSpeed = 0.03; // small = slow, big = fast
let threadHang = 30;  // how much a thread hangs down

// All the apartments are stored here
let apartments = [];

// Every connection is two apartments: { a: ..., b: ... }
let connections = [];

// The apartment we started dragging from (null = not dragging)
let grabbing = null;

function setup() {
  createCanvas(900, 600);
  colorMode(HSB, 360, 100, 100, 100);
  createApartments();
}

function draw() {
  drawSky();
  drawBuilding();

  for (let i = 0; i < apartments.length; i++) {
    apartments[i].update();
    apartments[i].display();
  }

  drawConnections();
  drawDragging();
  drawMouseOver();
}

// ---------- MOUSE ----------

// Start dragging: remember which window we pressed
function mousePressed() {
  grabbing = findApartmentUnderMouse();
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
  // Do not connect the same two people twice
  if (areConnected(a, b)) {
    return;
  }

  connections.push({ a: a, b: b });
  a.targetWarmth = 1;
  b.targetWarmth = 1;
}

function areConnected(a, b) {
  for (let i = 0; i < connections.length; i++) {
    let c = connections[i];
    // a-b and b-a are the same connection
    if ((c.a == a && c.b == b) || (c.a == b && c.b == a)) {
      return true;
    }
  }
  return false;
}

function drawConnections() {
  for (let i = 0; i < connections.length; i++) {
    let a = connections[i].a;
    let b = connections[i].b;
    drawThread(a.personX, a.personY, b.personX, b.personY);
  }
}

// While dragging, the thread follows the mouse
function drawDragging() {
  if (grabbing != null) {
    drawThread(grabbing.personX, grabbing.personY, mouseX, mouseY);
  }
}

// A thread of light that hangs down a little in the middle
function drawThread(x1, y1, x2, y2) {
  noFill();

  // Wide and transparent = glow
  stroke(40, 60, 100, 20);
  strokeWeight(8);
  bezier(x1, y1, x1, y1 + threadHang, x2, y2 + threadHang, x2, y2);

  // Thin and bright = the thread
  stroke(45, 35, 100);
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

// Gradient: one line per pixel, a little brighter each time
function drawSky() {
  strokeWeight(1);
  for (let y = 0; y < height; y++) {
    let lightLevel = map(y, 0, height, 6, 30);
    stroke(230, 60, lightLevel);
    line(0, y, width, y);
  }
  noStroke();
}

function drawBuilding() {
  fill(230, 45, 9);
  rect(50, 50, width - 100, height - 50);
}
