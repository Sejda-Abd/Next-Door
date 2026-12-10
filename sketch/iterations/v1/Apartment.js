// One apartment = one window with one person inside
class Apartment {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;

    // Each person sits in a slightly different place
    this.personX = this.x + random(20, this.w - 20);

    // Each window starts at a different place in the noise,
    // so they do not all flicker together
    this.noiseStart = random(1000);
  }

  display() {
    // noise() changes smoothly, like the light of a screen
    let n = noise(this.noiseStart + frameCount * 0.02);
    let lightLevel = map(n, 0, 1, 10, 85);

    // Soft glow around the window
    fill(215, 60, lightLevel, 15);
    rect(this.x - 6, this.y - 6, this.w + 12, this.h + 12, 6);

    // The window, in cold blue light
    fill(215, 55, lightLevel);
    rect(this.x, this.y, this.w, this.h, 2);

    this.displayPerson();
  }

  displayPerson() {
    let bottom = this.y + this.h;

    fill(230, 50, 7);
    circle(this.personX, bottom - 32, 16);               // head
    arc(this.personX, bottom, 34, 42, PI, TWO_PI);       // shoulders
  }
}
