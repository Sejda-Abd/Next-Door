// NEXT DOOR - step 1: the building at night

// Values to play with
let columns = 9;
let rows = 5;
let apartmentWidth = 60;
let apartmentHeight = 70;
let gap = 25;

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

  for (let i = 0; i < apartments.length; i++) {
    apartments[i].display();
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
