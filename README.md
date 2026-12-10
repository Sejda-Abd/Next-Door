# Next Door

Student: [Sejida Ben Abdellatif], 20261477
Track: C. Both
p5.js version: 1.11.10 | Extra libraries: p5.sound (from the same p5.js 1.11.10 package, loaded from a link in index.html)
Online sketch: [p5.js Web Editor link]
Video: Video/CP_BenAbdellatif.mp4

## How to run
- Online: open the link above
- Locally: open sketch/ with a local server (e.g. VS Code Live Server). Internet is needed, because p5.js, p5.sound and the font are loaded from links.
- Best viewed: [browser you tested], window of at least 900 x 600 pixels. Sound on (quiet). No webcam or microphone needed.

## Controls
- Start screen: click anywhere to begin (this also turns the sound on)
- Mouse: press on one window, drag to another window and release to connect two neighbours. A soft note plays.
- Drag between the same two neighbours again to make their connection strong again
- When every neighbour has at least one connection, the ending begins. When the last sentence is fully visible, click to start again.

## Techniques used (5+ from 3+ groups)
- Drawing & colour: HSB colour mode - `setup()` in sketch.js
- Drawing & colour: gradient - `drawSky()` in sketch.js
- Drawing & colour: transparency - `drawThread()` in sketch.js, `display()` in Apartment.js
- Drawing & colour: colour change from night to sunrise with lerp - `drawSky()` and `drawEndScene()` in sketch.js
- Space & motion: easing with lerp - `update()` in Apartment.js
- Structure: nested loops - `createApartments()` in sketch.js
- Structure: class and array of objects - `Apartment` class, `apartments` array
- Structure: scenes (start, play, end) with a `scene` variable and if / else if - `draw()`, `mousePressed()`, `drawStartScene()`, `drawPlayScene()`, `drawEndScene()`, `restart()` in sketch.js
- Chance & systems: random and Perlin noise - `constructor()` and `display()` in Apartment.js
- Interaction: mouse events - `mousePressed()` and `mouseReleased()` in sketch.js
- Typography: Google Font with `textFont()`, `textSize()`, `textStyle()` and a text that fades in - `setup()`, `drawStartScene()` and `drawEndScene()` in sketch.js, font link in index.html
- Sound: p5.Oscillator and p5.Envelope, one soft note for each connection, `userStartAudio()` on the first click - `setupSound()`, `playNote()` and `mousePressed()` in sketch.js

## Content note (if needed)
- The piece is about loneliness. It contains no graphic content.

## References, assets and AI use
- Class example "DragCircles" (Prof. José Graça): the idea of the `grabbing` variable for dragging
- Sources about loneliness: [source 1], [source 2]
- Artworks and moodboard references: [add]
- Font: Lora, designed by Cyreal, from Google Fonts, SIL Open Font License. [link]
- Sound: no sound files. The notes are made in the code with p5.sound.
- Library: p5.sound [link]
- AI tools:  Claude Code  was used to test the first versions (v1 to v4), explain the code and draft this README. 