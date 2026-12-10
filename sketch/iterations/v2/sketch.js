// NEXT DOOR - step 2: click a window to warm it

// Values to play with
let columns = 9;
let rows = 5;
let apartmentWidth = 60;
let apartmentHeight = 70;
let gap = 25;
let warmSpeed = 0.03; // small = slow, big = fast

// All the apartments are stored here
let apartments = [];

function setup() {
  createCanvas(900, 600);
  colorMode(HSB, 360, 100, 100, 100);
  createApartments();
}

function draw() {
  drawSky();
  drawBuilding();

  // Normal arrow, unless the mouse is over a window
  cursor(ARROW);

  for (let i = 0; i < apartments.length; i++) {
    apartments[i].update();
    apartments[i].display();

    if (apartments[i].isMouseOver()) {
      cursor(HAND);
      apartments[i].displayOutline();
    }
  }
}

// p5.js calls this once for every click
function mousePressed() {
  for (let i = 0; i < apartments.length; i++) {
    if (apartments[i].isMouseOver()) {
      apartments[i].targetWarmth = 1;
    }
  }
}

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
