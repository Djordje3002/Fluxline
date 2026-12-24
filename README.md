# Fluxline

[**Play the live reel**](https://djordje3002.github.io/Fluxline/)

An interactive motion design project for a fictional London home repair service. A dripping pipe sets off a 52-second story, from a late-night leak to finding and booking an engineer.

## Explore

Select **Play reel** to watch all eight chapters, or use the scroll wheel, swipe gestures, arrow keys or **Chapters** menu to move through the story. Click or tap the water to make ripples. Select a trade to try the booking demo.

| Chapter | Animation |
| --- | --- |
| The leak | An orange pipe draws across a wet tiled wall. Falling drops disturb the reflected type. |
| After midnight | Two rolling clock displays settle at 02:47. |
| The search | A phone rises through bubbles and types a search. |
| The response | A tilted service page comes into view. |
| Six trades | Service tiles flip into place. |
| Booking | A sample visit moves from time selection to confirmation. |
| The impact | Water columns fill and service indicators animate. |
| The mark | The pipes assemble into the Fluxline monogram. |

The booking demo runs locally. It sends no requests to an engineer. All service figures are illustrative.

## Run locally

Clone the repository and start a static server from the project directory.

```sh
git clone https://github.com/Djordje3002/Fluxline.git
cd Fluxline
python3 -m http.server 8000
```

Open [localhost on port 8000](http://localhost:8000/). No package installation or build step is needed. Opening index.html directly uses the Canvas 2D fallback for the reflection.

## Implementation

- **index.html** contains the scene markup and playback controls.
- **story.js** manages the timeline, gestures, navigation, reduced motion and booking demo.
- **water.js** draws the pipe and droplets in Canvas 2D and uses a WebGL shader to distort the reflected scene.
- **style.css** defines responsive layouts and transitions.
- **mark.svg**, **wall.jpg** and **door.jpg** are the project artwork. The background photographs are AI-generated.
- **jakarta.woff2** bundles Plus Jakarta Sans under the [SIL Open Font License](font-license.txt).

## Deployment

GitHub Pages serves the repository root on the main branch. All assets are local and use relative paths.
