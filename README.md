# Next Door

**Student:** Sejida Ben Abdellatif, 20261477
**Track:** C. Both
**p5.js version:** 1.11.10 | **Extra libraries:** p5.sound (from the same p5.js 1.11.10 package, loaded from a link in index.html)
**Online sketch:** https://sejda-abd.github.io/Next-Door/sketch/
**Video:** Video/CP_BenAbdellatif.mp4

An interactive piece about loneliness in apartment buildings. Forty-five neighbours live a few metres apart, each alone behind a cold blue window. The viewer connects them one by one, but a connection only lasts if it is cared for.

## How to run
- Online: open the link above.
- Locally: open `sketch/` with a local server (e.g. VS Code Live Server). Internet is needed, because p5.js, p5.sound and the font are loaded from links.
- Best viewed: Firefox, window of at least 900 x 600 pixels. Sound on (quiet). No webcam or microphone needed.

## Controls
- Start screen: click anywhere to begin (this also turns the sound on).
- Mouse: press on one window, drag to another window and release to connect two neighbours. A soft note plays.
- A connection fades over 60 seconds. Drag between the same two neighbours again to make it strong again.
- When every neighbour has at least one connection, the ending begins. When the last sentence is fully visible, click to start again.

## Techniques used (5+ from 3+ groups)
| Group | Technique | Where |
| --- | --- | --- |
| Drawing & colour | HSB colour mode | `setup()` in sketch.js |
| Drawing & colour | Gradient | `drawSky()` in sketch.js |
| Drawing & colour | Transparency | `drawThread()` in sketch.js, `display()` in Apartment.js |
| Drawing & colour | Night-to-sunrise colour change with `lerp()` | `drawSky()` and `drawEndScene()` in sketch.js |
| Space & motion | Easing with `lerp()` | `update()` in Apartment.js |
| Structure | Nested loops | `createApartments()` in sketch.js |
| Structure | Class and array of objects | `Apartment` class, `apartments` array |
| Structure | Scenes (start, play, end) with a `scene` variable and if / else if | `draw()`, `mousePressed()`, `drawStartScene()`, `drawPlayScene()`, `drawEndScene()`, `restart()` in sketch.js |
| Chance & systems | `random()` and Perlin `noise()` | `constructor()` and `display()` in Apartment.js |
| Interaction | Mouse events (press, drag, release) | `mousePressed()` and `mouseReleased()` in sketch.js |
| Typography | Google Font with `textFont()`, `textSize()`, `textStyle()`, and a sentence that fades in | `setup()`, `drawStartScene()` and `drawEndScene()` in sketch.js; font link in index.html |
| Sound | `p5.Oscillator` and `p5.Envelope`: one soft note for each connection; `userStartAudio()` on the first click | `setupSound()`, `playNote()` and `mousePressed()` in sketch.js |

12 techniques from 7 groups.

## Content note
The piece is about loneliness. It contains no graphic content.

## References, assets and AI use
- **Class example:** "DragCircles" (Prof. José Graça): the idea of the `grabbing` variable for dragging.
- **Sources about loneliness:**
  - WHO Commission on Social Connection (2025), *From loneliness to social connection*: https://www.who.int/groups/commission-on-social-connection/report
  - U.S. Surgeon General (2023), *Our Epidemic of Loneliness and Isolation*: https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf
- **Moodboard references:**
  - Edward Hopper, *Night Windows* (1928): https://www.moma.org/collection/works/79270
  - Edward Hopper, *Room in New York* (1932): https://whitney.org/exhibitions/edward-hopper-new-york/art?section=2
  - Gail Albert Halaban, *Out My Window* (2007–): https://www.eastman.org/gail-albert-halaban-out-my-window
  - Chris Ware, *Building Stories* (2012): https://www.penguinrandomhouse.com/books/185702/building-stories-by-chris-ware/
  - Jonathan Harris & Sep Kamvar, *We Feel Fine* (2006): https://www.moma.org/collection/works/196071
  - Zach Lieberman, *Daily Sketches* (2016–): https://zachlieberman.medium.com/daily-sketches-2016-28586d8f008e
- **Font:** Lora, designed by Cyreal, from Google Fonts, SIL Open Font License: https://fonts.google.com/specimen/Lora
- **Sound:** no sound files. The notes are made in the code with p5.sound.
- **Library:** p5.sound: https://github.com/processing/p5.js-sound
- **AI tools:** Claude Code was used to test the first versions (v1 to v4), explain the code and draft this README. 