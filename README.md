<h1 align="center">Rillway</h1>

<p align="center">A leaking pipe sets off a late-night repair in London. Play the 52-second reel or explore its eight chapters at your own pace.</p>

<p align="center"><a href="https://djordje3002.github.io/Fluxline/"><strong>Play the reel ↗</strong></a> &nbsp; · &nbsp; Canvas 2D · WebGL · Motion design</p>

[![Rillway — One drip. Wide awake.](rillway.svg)](https://djordje3002.github.io/Fluxline/)

[Chapters](#explore) · [Water rendering](#how-the-reflection-works) · [Run locally](#run-locally)

## Watch the lettering in the water

Tap twice below the brass pipe. The reflected letters stretch around each impact while the lettering on the wall stays still. The effect comes from drawing the artwork once and distorting just the part below the waterline.

## How the reflection works

[water.js](water.js) draws the wall, pipe and lettering on one canvas. Once the entrance settles, it reuses that image as a texture. The shader only has to distort the bottom quarter of the scene.

Tap the water twice. The shader tracks up to four recent impacts, stretching the rings horizontally to suggest perspective. A separate canvas draws falling drops and the splash.

[story.js](story.js) stores each chapter's duration and computes its start time. The chapter picker and continuous playback share those timings. With reduced motion enabled, each chapter presents a settled frame.

<details>
<summary>Design history · Original blue and copper study</summary>

This early preview used the Canvas 2D fallback, which offsets horizontal strips of the reflection. The current reel uses emerald tiles, champagne brass and a three-wave mark.

![Original Fluxline preview with an orange pipe and reflected lettering](reflection.jpg)
</details>

## Explore

Select **Play reel** to watch all eight chapters, or use the scroll wheel, swipe gestures, arrow keys or **Chapters** menu to move through the story. Click or tap the water to make ripples. Select a trade to try the booking demo.

| Chapter | Animation |
| --- | --- |
| The leak | A champagne brass pipe draws across wet emerald tiles. Falling drops disturb the reflected type. |
| After midnight | Two rolling clock displays settle at 03:16. |
| The search | A phone rises through bubbles and types a search. |
| The response | A tilted service page comes into view. |
| Six trades | Service tiles flip into place. |
| Booking | A sample visit moves from time selection to confirmation. |
| The impact | Water columns fill and service indicators animate. |
| The mark | Three brass pipes curl into the mint waves of the Rillway logo. |

The booking demo runs locally. It sends no requests to an engineer. All service figures are illustrative.

## Run locally

Clone the repository and start a static server from the project directory.

```sh
git clone https://github.com/Djordje3002/Fluxline.git
cd Fluxline
python3 -m http.server 8000
```

Open [localhost on port 8000](http://localhost:8000/). No package installation or build step is needed. Opening index.html directly uses the Canvas 2D fallback for the reflection.

## Project files

- **index.html** contains the scene markup and playback controls.
- **story.js** manages the timeline, gestures, navigation, reduced motion and booking demo.
- **water.js** draws the pipe and droplets in Canvas 2D and uses a WebGL shader to distort the reflected scene.
- **style.css** defines responsive layouts and transitions.
- **mark.svg**, **wall.jpg** and **door.jpg** are the project artwork. The background photographs are AI-generated.
- **jakarta.woff2** bundles Plus Jakarta Sans under the [SIL Open Font License](font-license.txt).

## Deployment

GitHub Pages serves the repository root on the main branch. All assets are local and use relative paths.

[Play the reel ↗](https://djordje3002.github.io/Fluxline/) · [More interactive projects](https://github.com/Djordje3002#03--creative-development--3d)
