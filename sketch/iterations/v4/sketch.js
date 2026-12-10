// NEXT DOOR - step 4: connections fade without care

// Values to play with
let columns = 9;
let rows = 5;
let apartmentWidth = 60;
let apartmentHeight = 70;
let gap = 25;
let warmSpeed = 0.03; // small = slow, big = fast
let threadHang = 30;  // how much a thread hangs down
let fadeSeconds = 60; // how long a connection lives without care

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
  createApartments();
}

function draw() {
  drawSky();
  drawBuilding();

  fadeConnections();
  warmConnectedPeople();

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
  let oldConnection = findConnection(a, b);

  if (oldConnection != null) {
    oldConnection.strength = 1; // care for it: strong again
  } else {
    connections.push({ a: a, b: b, strength: 1 });
  }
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
