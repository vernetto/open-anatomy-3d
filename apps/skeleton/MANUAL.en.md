# Human skeleton 3D — English guide

An interactive 3D atlas of the human skeleton (277 structures from BodyParts3D and Z-Anatomy) for nursing and health-science students: spoken lessons, quizzes, voice commands, joints that move, a knee lab with muscles and ligaments, simulated fractures, a realistic bone view and an AI assistant.

## Language

The app is bilingual. The **EN** / **IT** button at the top switches language (the page reloads); the choice is saved in the browser. You can also open it with `?lang=en` or `?lang=it` in the address. With no saved choice, the browser language is used.

In English mode the interface, cards, descriptions, guide and messages are in English, all six recorded lessons are fully translated, the microphone listens in English and the voice is English (British voices are preferred; you can change it in the lesson panel). Italian commands keep working too.

## Getting started

- **Mouse**: drag to rotate, wheel to zoom towards the pointer (Shift fast, Ctrl slow), right button or two fingers to pan, double-click a bone to centre it, click a bone for its card.
- **Keyboard**: `/` command bar, `N` names, `B` bend-joints mode, `R` initial view, `Esc` closes guide, quiz, exploration or selection.
- **Command bar**: type a command and press Enter; suggestions appear as you type (arrows, Tab, Enter). The **?** button opens the full guide with the index of terms.
- **Voice**: press the microphone and speak. It needs HTTPS and Chrome, Edge or Safari; it does not work inside claude.ai.
- All panels float: drag them by their bar, resize from the bottom-right corner, double-click the bar to put them back.

## Commands (examples)

| What | Examples |
|---|---|
| View | `focus on the skull`, `view from behind`, `side view`, `zoom in 2x in 3 seconds`, `rotate the view left by 90 degrees`, `initial view` |
| Bones and parts | `focus on the left femur`, `where is the sphenoid?`, `focus on the linea aspera`, `explore the pelvis` |
| Joints | `focus on the acromioclavicular joint`, `focus on the knee joint`, `what kind of joint is the elbow` |
| Movements | `flex the right elbow`, `flex the left knee 90 degrees` (sets), `flex the elbow by 30 degrees` (adds), `raise the arms`, `pronate the left forearm`, `turn the head left by 45 degrees`, `bend the trunk forwards` |
| Poses | `sit`, `squat`, `wave`, `take a step`, `anatomical position` |
| Questions | `how many bones does the hand have?`, `which bones form the carpus?`, `which bones does the sphenoid articulate with?`, `what kind of bone is the patella?` |
| Colours, names, visibility | `colour the sphenoid bone pink`, `colour the lumbar vertebrae blue`, `remove all colours`, `show the names`, `hide the ribs`, `show all` |
| Isolating | `isolate C1 and C2`, `hide everything except the femur and the tibia`; Ctrl/Shift + click selects several bones, then **Isolate** |
| Skull | `open the skull`, `close the skull`, `sagittal section`, `remove the section`, `open the mouth` |
| Fractures | `displaced fracture of the right femur`, `transverse fracture of the left tibia`, `colles fracture`, `reduce the fracture`, `remove the fracture` |
| Realistic view | `realistic view`, `show the femur realistic`, `normal view` (or the **Realistic** button) |
| Images | `images of the femur` (Wikipedia/Wikimedia plates, with authors and licences) |
| Spine | `spine mode`, `animate the spine`, `exit spine mode` |
| Knee lab | `knee lab`, `highlight the flexors`, `show the bursae`, `hide the quadriceps`, `animate`, `close the lab` |
| Undo | `undo`, `undo all`, `reset all` |

Chain several commands with "and", "then" or a comma: `flex the elbow and the left knee, then turn the head`. Without a side, the right limb moves; "the arms", "the legs", "both" move both.

## Lessons and quizzes

- Full spoken lessons: skull, knee, shoulder, vertebral column, pelvis and hip, foot and ankle (`tell me about the knee`). The view follows the topic and the joints move.
- For any bone or joint: `tell me about the femur`, `tell me about the acromioclavicular joint` — a short lesson built from the data.
- During a lesson: Space pauses, Esc or `stop` ends, `next`, `back`, `repeat`.
- Quizzes: `quiz`, `quiz me on the bones of the hand`, `quiz on the parts of the femur`; answer by clicking, typing or speaking; `exit the quiz`.

## Scripts

The **Script** button opens a console that runs one command per line, for automatic presentations. Extra script instructions: `wait 2`, `wait` (waits for Space or ▶), `say: text` (spoken subtitle), `write: text` (silent subtitle), `remove subtitle`, `pace 1.5`, `voice: Daniel`, `voice speed 1.1`, `messages on/off`, `repeat 3 … end`, `wait for end of lesson`. The **Examples** menu has an English syntax guide and two demos. From JavaScript: `Scheletro.esegui(text)`.

## AI assistant

See `AI.en.md`: setup through the Cloudflare proxy or a key in the browser, costs, limits.

## Self-hosting

Upload the whole folder (with `_worker.js` in the root) to Cloudflare Pages, ideally behind Cloudflare Access. The app needs a web server: opening `index.html` as a file does not work. For a local test: `python3 server.py` and open `http://localhost:8000`.

## Known limits

- Messages built on the fly (e.g. fracture descriptions) are translated piece by piece and can contain the odd Italian word.
- The full Italian manual (`MANUALE.md`) is more detailed than this guide.
- Teaching values (angles, ligament tension) are approximations, not measurements.

Model: BodyParts3D © DBCLS (CC BY-SA 2.1 JP) and Z-Anatomy (CC BY-SA 4.0).
