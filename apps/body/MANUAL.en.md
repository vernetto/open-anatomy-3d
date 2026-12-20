# Human body 3D — English guide

An interactive 3D atlas of muscles, organs, vessels and nerves from Z-Anatomy, with structure cards, removable muscle layers, sections, spoken lessons, quizzes, voice commands and an AI assistant.

## Language

The app is bilingual. The **EN** / **IT** button at the top switches language (the page reloads); the choice is saved in the browser. You can also open it with `?lang=en` or `?lang=it`. With no saved choice, the browser language is used.

In English mode the interface, structure names, cards (`descrizioni_en.json`), guide and messages are in English, all ten lessons are fully translated, the microphone listens in English and the voice is English. Italian commands keep working too.

## Getting started

- **Mouse**: drag to rotate, wheel to zoom (Shift fast, Ctrl slow), right button or two fingers to pan, double-click to centre, click a structure for its card.
- **Keyboard**: `/` command bar, `N` names, `T` scalpel, `R` initial view, `Esc` closes.
- **Left panel**: systems with opacity sliders and muscle depth, sections, views, lessons.
- **Scalpel** (T): one click removes the structure under the mouse; `undo` puts it back.
- Panels float: drag by the bar, resize from the bottom-right corner.

## Commands (examples)

| What | Examples |
|---|---|
| Finding | `focus on the heart`, `focus on the right deltoid muscle`, `where is the pancreas`, `what is the spleen`, `details of the liver` |
| Systems and layers | `remove the superficial muscles`, `remove another layer`, `put back a layer`, `layer 3`, `show all muscles`, `hide the skeleton`, `show the digestive system`, `only the heart`, `show only the nervous system` |
| Isolating | `isolate the heart and the lungs`, `hide everything except the heart`; Ctrl/Shift + click, then **Isolate**; `show all` |
| Transparency | `make the muscles transparent`, `make the muscles opaque` |
| Sections | `transverse section at 125 cm`, `sagittal section`, `coronal section`, `remove the section` |
| View | `view from behind`, `side view`, `zoom in 2x in 3 seconds`, `rotate the view right by 90 degrees`, `automatic rotation`, `stop the rotation` |
| Colours and names | `colour the pancreas yellow`, `remove the colours`, `show the names` |
| Lessons | `tell me about the heart` (heart, lungs, liver, stomach, intestine, pancreas, kidneys, brain, endocrine glands, spleen and lymphatic system); for other structures a short spoken card |
| Quizzes | `quiz on the organs`, `quiz on the muscles of the arm`, `quiz on the heart` |
| Undo | `undo`, `reset all` |

## Scripts

The **Script** button runs one command per line: `wait 2`, `say: text`, `write: text`, `remove subtitle`, `pace 1.5`, `voice: Daniel`, `repeat 3 … end`. The **Examples** menu has English demos. From JavaScript: `Corpo.esegui(text)`.

## AI assistant

See `AI.en.md`.

## Self-hosting

Upload the whole folder to Cloudflare Pages (with `_worker.js` in the root if you use the AI proxy), ideally behind Cloudflare Access. A web server is required; for local tests run `python3 -m http.server` in the folder.

## Known limits

- Messages built on the fly are translated piece by piece and can contain the odd Italian word.
- Some named details of organs have no English name in the source data and stay in Italian/Latin.

Model: Z-Anatomy (CC BY-SA 4.0), derived from BodyParts3D © DBCLS (CC BY-SA 2.1 JP). Adult male model.
