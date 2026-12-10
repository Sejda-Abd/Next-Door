// One apartment = one window with one person inside
class Apartment {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;

    // Each person sits in a slightly different place
    this.personX = this.x + random(20, this.w - 20);
    this.personY = this.y + this.h - 12; // the chest, where threads begin

    // Each window starts at a different place in the noise,
    // so they do not all flicker together
    this.noiseStart = random(1000);

    // 0 = cold and alone, 1 = warm
    this.warmth = 0;        // how warm it is now
    this.targetWarmth = 0;  // how warm it wants to be
  }

  // Every frame, move a small step closer to the target
  update() {
    this.warmth = lerp(this.warmth, this.targetWarmth, warmSpeed);
  }

  // true if the mouse is inside the window, false if not
  isMouseOver() {
    return mouseX > this.x && mouseX < this.x + this.w &&
           mouseY > this.y && mouseY < this.y + this.h;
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

    // Warm light on top: invisible at 0, fully visible at 1
    fill(35, 70, 95, this.warmth * 20);
    rect(this.x - 10, this.y - 10, this.w + 20, this.h + 20, 10);
    fill(35, 65, 95, this.warmth * 100);
    rect(this.x, this.y, this.w, this.h, 2);

    this.displayPerson();
  }

  displayOutline() {
    noFill();
    stroke(35, 40, 100);
    strokeWeight(2);
    rect(this.x, this.y, this.w, this.h, 2);
    noStroke();
  }

  displayPerson() {
    let bottom = this.y + this.h;
    let headUp = this.warmth * 5; // a warm person lifts their head

    fill(230, 50, 7);
    circle(this.personX, bottom - 30 - headUp, 16);     // head
    arc(this.personX, bottom, 34, 42, PI, TWO_PI);       // shoulders
  }
}
