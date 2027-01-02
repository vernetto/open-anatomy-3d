# Open Nursing 3D

[![Deploy](https://github.com/vernetto/open-nursing-3d/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/vernetto/open-nursing-3d/actions/workflows/deploy.yml)
[![Browser tests](https://github.com/vernetto/open-nursing-3d/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/vernetto/open-nursing-3d/actions/workflows/test.yml)
[![ESLint](https://github.com/vernetto/open-nursing-3d/actions/workflows/lint.yml/badge.svg?branch=main)](https://github.com/vernetto/open-nursing-3d/actions/workflows/lint.yml)
[![CodeQL](https://github.com/vernetto/open-nursing-3d/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/vernetto/open-nursing-3d/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/vernetto/open-nursing-3d/badge)](https://scorecard.dev/viewer/?uri=github.com/vernetto/open-nursing-3d)
[![Tested with Playwright](https://img.shields.io/badge/tested_with-Playwright-2EAD33)](https://playwright.dev)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)
[![Content: CC0 1.0](https://img.shields.io/badge/content-CC0_1.0-lightgrey)](LICENSES.md)

Free interactive nursing, anatomy and physiology lessons in the browser, in English and Italian: https://open-nursing-3d.pages.dev
Made for nursing students, open to everyone. No install, no login, no tracking.

Until 26 December 2026 the site was called Open Anatomy 3D. The old address, https://open-anatomy-3d.pages.dev, stays online for a few weeks as it was on that day and gets no updates.

## Screenshots

Click a picture to open the module.

<table>
<tr>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/body/"><img src="docs/screenshots/body.jpg" alt="Human body 3D: muscles, organs, vessels and nerves, layer by layer"></a><br>Human body 3D: muscles, organs, vessels and nerves, layer by layer</td>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/cranium/"><img src="docs/screenshots/skull.jpg" alt="Inside the skull: every bone, suture and opening"></a><br>Inside the skull: every bone, suture and opening</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/muscles/"><img src="docs/screenshots/muscles.jpg" alt="The muscles: 118 muscles, coloured by action"></a><br>The muscles: 118 muscles, coloured by action</td>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/peripheral-nerves/"><img src="docs/screenshots/nerves.jpg" alt="The nerves, one by one: 57 nerves in 3D"></a><br>The nerves, one by one: 57 nerves in 3D</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/heart/"><img src="docs/screenshots/heart.jpg" alt="Heart lab: rhythms, valves, pressures and ECG"></a><br>Heart lab: rhythms, valves, pressures and ECG</td>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/knee/"><img src="docs/screenshots/knee.jpg" alt="Knee 3D: ligament tension as the joint moves"></a><br>Knee 3D: ligament tension as the joint moves</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/labs/"><img src="docs/screenshots/lab-report.jpg" alt="Blood and urine tests: read a report, value by value"></a><br>Blood and urine tests: read a report, value by value</td>
<td width="50%" valign="top"><a href="https://open-nursing-3d.pages.dev/wounds/"><img src="docs/screenshots/wound-care.jpg" alt="Wounds and dressings: the twelve phases of a dressing change"></a><br>Wounds and dressings: the twelve phases of a dressing change</td>
</tr>
</table>

3D models: Z-Anatomy (CC BY-SA 4.0) and BodyParts3D (CC BY-SA 2.1 JP), see [Credits](#credits).

## Modules

| App | Path | Source |
|---|---|---|
| Human Skeleton 3D | `/skeleton/` | `apps/skeleton/` (sources + `build-sito.py`) |
| Human Body 3D | `/body/` | `apps/body/` (sources + `build-sito.py`) |
| Heart 3D | `/heart/` | `apps/heart/index.html` |
| Lung 3D | `/lung/` | `apps/lung/index.html` |
| &nbsp;&nbsp;↳ lab: Which oxygen device? | `/lung/oxygen/` | `apps/lung/oxygen/` (`lab.js` content, `app.js` views; page shell `apps/guide/lab.html`, listed in `LABS` in `build.py`; test: `node apps/lung/oxygen/tests/run.mjs`) |
| Knee 3D | `/knee/` | `apps/knee/index.html` |
| Foot 3D | `/foot/` | `apps/foot/index.html` |
| Shoulder and hip 3D | `/shoulder-hip/` | `apps/shoulder-hip/` (`index.html` engine + `content.js` bilingual texts; `bones.bin`/`bones.json` extracted from the Skeleton by `model/build_bones.mjs`; test: `apps/shoulder-hip/tests/t1.mjs`) |
| The elbow | `/elbow/` | `apps/elbow/` (`data.js`, `teach.js`, `scene.js` pose and injuries, `app.js` views; shared 3D engine and tabs in `apps/guide/joint.js`, `joint-ui.js`, `joint.css`; model and `parts.js` built by `apps/elbow/model/build_parts.mjs`, see `ATTRIBUTION-modello.md`; test on the built site: `node apps/elbow/tests/run.mjs`) |
| The hand | `/hand/` | `apps/hand/` (`data.js`, `teach.js`, `scene.js` finger joints, soft tissue and injuries, `app.js` views; shared 3D engine and tabs in `apps/guide/joint.js`, `joint-ui.js`, `joint.css`; model and `parts.js` built by `apps/elbow/model/build_parts.mjs`, see `ATTRIBUTION-modello.md`; test on the built site: `node apps/hand/tests/run.mjs`) |
| The joints | `/joints/` | `apps/joints/` (`data.js` every joint of the body with type, bones, TA98 codes, range with source; `types.js` types, trees, movements and terms; `bones.js` short bone names → meshes; `points.js` contact points written by `model/build_points.mjs`; `scene.js` jointed skeleton and mechanical models, `models.js` drawn figures, `app.js` views; skeleton model copied from `apps/skeleton/` by `build.py`; test on the built site, completeness against Terminologia Anatomica included: `node apps/joints/tests/run.mjs`) |
| The muscles | `/muscles/` | `apps/muscles/` (`acts.js` movements and what each muscle does; `cards1-3.js` 118 cards with TA98 codes, and the list of what is left out; `more.js` comparisons and care; `muscle.js` bends the muscles with the bones; `muscles.bin.gz` + `muscles.json` written by `model/build_muscles.mjs` from the Human Body model; `app.js` views; jointed skeleton copied from `apps/joints/` and `apps/skeleton/` by `build.py`; test on the built site, with completeness against Terminologia Anatomica and shortening of every muscle: `node apps/muscles/tests/run.mjs`) |
| The nerves, one by one | `/peripheral-nerves/` | `apps/peripheral-nerves/` (`nerves1-3.js` 57 nerve cards; `how.js` structure, signal, injury, plexuses; `ward.js` care and the neurovascular check; `teach.js`, `app.js` views; `nerve.js` 3D engine: tubes that follow the bones, signal wave, cut, skin areas; `nerves.bin.gz` + `nerves.json` written by `model/build_nerves.mjs` from the Human Body model, with drawn stretches where the model is broken, and skin areas painted by `model/zones.mjs`; skeleton, muscles and skin copied by `build.py` from `apps/skeleton/`, `apps/joints/`, `apps/muscles/`, `apps/landmarks/`; credits in `ATTRIBUTION-modello.md`; test on the built site: `node apps/peripheral-nerves/tests/run.mjs`) |
| The circulatory system | `/circulation/` | `apps/circulation/` (`vessels1-2.js` 131 vessel cards with measured values and their sources; `flow.js` flow and pressure model: organ beds, vessels, posture, effort, blood loss; `ward.js` care; `teach.js`, `app.js` views; `vessel.js` 3D engine: all vessels in one mesh, blood that follows the distance from the heart, pressure colours; `flow.bin.gz` + `vessels.json` written by `model/build_vessels.mjs` from `apps/body/cardio.glb`, with declared drawn stretches where the model is broken; vessels, skeleton and organs copied by `build.py` from `apps/body/`; credits in `ATTRIBUTION-modello.md`; tests: `node apps/circulation/tests/flow.mjs` for the sums, `PART=1..4 node apps/circulation/tests/run.mjs` on the built site) |
| Pulses | `/pulses/` | `apps/pulses/` (`sites-info.js` 16 palpable pulses and the apex; `clinic.js` 35 clinical pictures and 8 myths; `people.js` 14 people to examine; `wave.js` rhythms, waves, pulse deficit and counting error, no browser needed; `teach.js`, `app.js` views; `palp.js` gloved hands, stethoscope and Doppler on top of the 3D body of `apps/landmarks/` (`scene.js`, `skin.glb`, `deep.glb`, `points.js`, copied by `build.py`); `sites.js` skin and artery points written by `model/build_pulses.mjs`; credits in `ATTRIBUTION-modello.md`; tests: `PART=1..4 node apps/pulses/tests/run.mjs` on the built site) |
| The jaw | `/jaw/` | `apps/jaw/` (`data.js`, `teach.js`, `scene.js` pose, disc and airway, `app.js` views; shared 3D engine and tabs in `apps/guide/joint.js`, `joint-ui.js`, `joint.css`; model and `parts.js` built by `apps/elbow/model/build_parts.mjs`, see `ATTRIBUTION-modello.md`; test on the built site: `node apps/jaw/tests/run.mjs`) |
| One bone at a time | `/bones/` | `apps/bones/` (`bones.js` the 62 cards, `parts.js` 466 more named parts written by `model/build_parts.mjs`, `search.js` search over bones and parts with synonyms, `zones.js` lit area of long or wide parts, `scene.js` 3D stage, `app.js` narration and game; the skeleton model and its part positions are copied from `apps/skeleton/` by `build.py`; link to a part: `/bones/?bone=scapula&part=acromion`; view: drag turns, right button or Shift + drag moves, wheel zooms, arrow keys turn, Shift + arrows move, `+ - 0`, plus the buttons at the bottom; a click on the bone names that part (`whose()` in `scene.js`: only inside a checked area, otherwise the bone name and what is nearby); tests: `node apps/bones/tests/run.mjs`, `cerca.mjs` and `vista.mjs` (view and clicks on every part) in Chrome) |
| Inside the skull | `/cranium/` | `apps/cranium/` (`scene.js` 3D engine, `struct.js` structures, `pass.js` openings and nerves, `teach.js` lessons, `quiz.js`; `skull.bin`/`skull.json` from BodyParts3D by `model/build_skull.py`, licences in `ATTRIBUTION-modello.md`; tests: `node apps/cranium/tests/dati.mjs`, `viste.mjs` and `giro.mjs` in Chrome) |
| The film of the skull openings | `/foramina/` | `apps/foramina/` (narrated 3D film of 23 foramina; engine and skull loaded from `../cranium/`; `film.js` script, `holes.js` data, `vignettes.js` images, `player.js` voice and timeline, `stage.js` nerves, vessels and reopened canals, `quiz.js` tests and table; `geo.json`/`props.bin` from Z-Anatomy by `model/build_geo.py` with paths in `model/spec.py`, licences in `ATTRIBUTION-modello.md`; tests: `node apps/foramina/tests/dati.mjs` and `giro.mjs` in Chrome) |
| Kidney & fluids | `/kidney/` | `apps/kidney/` (`overview.js`: the big picture, inputs, outputs and four blocks; `rene3d.js` from `tools/rene3d.mjs`; test: `node apps/kidney/tests/run.mjs`) |
| Understanding the kidney | `/kidney-explained/` | `apps/kidney-explained/` (`figures.js` 18 SVG pictures with named zones, `quiz.js` 87 questions by picture, `gloss.js` glossary, `teach.js` cases, manual, sources, `app.js` view; the lessons are the chapters of the full lecture in `apps/guide/lecture/kidney-explained.js`; shell `kit.js`/`kit.css` copied by `build.py`; test: `node apps/kidney-explained/tests/run.mjs`) |
| &nbsp;&nbsp;↳ lab: 24-hour fluid balance | `/kidney/balance/` | `apps/kidney/balance/` (`lab.js` content, `app.js` views; page shell `apps/guide/lab.html`, listed in `LABS` in `build.py`; test: `node apps/kidney/balance/tests/run.mjs`) |
| Physiology animations (pacemaker, ventricular AP, calcium, ECG, advanced ECG) | `/<app>/`, Italian in `/<app>/it` | `apps/physiology/<app>.it.html` + `<app>.en.txt` |
| The Krebs cycle, animated | `/krebs/` | `apps/krebs/index.html` |
| Name that vertebra | `/vertebrae/` | `apps/vertebrae/` |
| Rebuild the skull | `/skull/` | `apps/skull/index.html` |
| Mystery patient | `/patient/` | `apps/patient/index.html`, `sbar.js` (SBAR handover after each case; test: `node apps/patient/tests/run.mjs`) |
| Nasogastric tube | `/nasogastric/` | `apps/nasogastric/` (see its README; 3D head, engine and photos are shared with `apps/procedures/`) |
| Urinary catheter: insertion simulator, daily care, removal | `/catheter/` | `apps/catheter/` (sources, with haptic bridge; see its README) |
| Access & procedures | `/procedures/` | `apps/procedures/` (sources, with syringe firmware; see its README) |
| Vital signs and NEWS2 | `/vitals/` | `apps/vitals/` (`data.js` thresholds, people and lessons, `teach.js` cases/quiz/manual, `why.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/vitals/tests/run.mjs`) |
| Doses and infusions | `/dosage/` | `apps/dosage/` (`data.js` problem generators and lessons, `teach.js`, `why.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/dosage/tests/run.mjs`) |
| Hands, gloves and isolation | `/hands/` | `apps/hands/` (`data.js` room, PPE and diseases, `teach.js`, `why.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/hands/tests/run.mjs`) |
| Giving medicines | `/meds/` | `apps/meds/` (`data.js` prescriptions, labels and errors, `teach.js`, `why.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/meds/tests/run.mjs`) |
| Venous access and infusion | `/cannula/` | `apps/cannula/` (`data.js`, `teach.js`, `why.js`, `app.js` views, `view3d.js`; the 3D arm and engine come from `apps/procedures/js/`; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/cannula/tests/run.mjs`) |
| BLS and AED | `/bls/` | `apps/bls/` (`data.js`, `teach.js`, `why.js`, `app.js` views (compression rhythm with the space bar); shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/bls/tests/run.mjs`) |
| Safe transfusion | `/transfusion/` | `apps/transfusion/` (`data.js`, `teach.js`, `why.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/transfusion/tests/run.mjs`) |
| Glucose, insulin and hypoglycaemia | `/glucose/` | `apps/glucose/` (`data.js`, `teach.js`, `why.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/glucose/tests/run.mjs`) |
| Caring for a person with diabetes | `/diabetes/` | `apps/diabetes/` (`figures.js` cell, insulin profiles, glucose curves, soles, belly and icon grids on top of `apps/falls/scenes.js` which `build.py` copies; `data.js` sources, the topics of the five tabs in one list `PH`, exercises and the two hand-written simulator stories; `teach.js`, `app.js` views; full lecture in `apps/guide/lecture/diabetes.js`; `/glucose/` keeps measuring, injecting and the curve of the day; test: `node apps/diabetes/tests/run.mjs`) |
| First aid | `/first-aid/` | `apps/first-aid/` (`fig.js` illustrations, `data.js` letters, techniques and emergency cards, `sim.js` twelve scenes, `teach.js`, `app.js` views; test on the built site: `node apps/first-aid/tests/run.mjs`) |
| Surface landmarks | `/landmarks/` | `apps/landmarks/` (`data.js` the 49 landmarks, `points.js` positions generated by `model/build_points.mjs`, `scene.js` 3D engine, `teach.js`, `app.js` views; `skin.glb` and `deep.glb` built by `model/build_skin.py`, `pack.mjs`, `build_deep.mjs`, see `ATTRIBUTION-modello.md`; test on the built site: `node apps/landmarks/tests/run.mjs`) |
| Fainting in older people | `/syncope/` | `apps/syncope/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/syncope/tests/run.mjs`) |
| Triage: who goes first | `/triage/` | `apps/triage/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/triage/tests/run.mjs`) |
| Children and newborns | `/child/` | `apps/child/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/child/tests/run.mjs`) |
| Palliative care | `/palliative/` | `apps/palliative/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/palliative/tests/run.mjs`) |
| Mental health: listening and safety | `/mental-health/` | `apps/mental-health/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/mental-health/tests/run.mjs`) |
| Stoma care in practice | `/stoma/` | `apps/stoma/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/stoma/tests/run.mjs`) |
| Chest drain | `/chest-drain/` | `apps/chest-drain/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/chest-drain/tests/run.mjs`) |
| Radiotherapy and radiation protection | `/radiation/` | `apps/radiation/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/radiation/tests/run.mjs`) |
| Hospital machines | `/machines/` | `apps/machines/` (`data.js` 20 machines, `models.js` + `view3d.js` 3D models, `figs.js` step-by-step figures (CT back-projection and gamma-camera counts are really computed), `photos.js` + `img/` Wikimedia Commons photos with credits, `teach.js`, `app.js`; `img/m-*.webp` thumbnails are renders of the models; test on the built site: `node apps/machines/tests/run.mjs`) |
| Heart failure and COPD | `/heart-lung/` | `apps/heart-lung/` (`data.js`, `teach.js`, `app.js` views; ward-to-home part: `pics.js` figures, `home.js` topics, sources and exercises, `lifeview.js` views, on top of `apps/oral-care/scenes.js` and `apps/alzheimer-parkinson/figures.js` which `build.py` copies; full lecture in `apps/guide/lecture/heart-lung.js`; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/heart-lung/tests/run.mjs`) |
| PICC, port and central line | `/central-line/` | `apps/central-line/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/central-line/tests/run.mjs`) |
| Anaphylaxis and seizures | `/anaphylaxis/` | `apps/anaphylaxis/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/anaphylaxis/tests/run.mjs`) |
| Dysphagia and assisted meals | `/dysphagia/` | `apps/dysphagia/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/dysphagia/tests/run.mjs`) |
| Basic care | `/basic-care/` | `apps/basic-care/` (`drawings.js` bed bath, guided movement of the joints, the still body from day 0 to 14, urine and sputum collection, on top of `scenes.js` from `apps/falls/` and `figures.js` from `apps/nutrition/`, which `build.py` copies; `data.js` 13 phases of the bath, movement, immobility and sample topics, exercises, sources; `teach.js`, `app.js` views; full lecture in `apps/guide/lecture/basic-care.js`; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`; test on the built site: `node apps/basic-care/tests/run.mjs`) |
| Mouth care | `/oral-care/` | `apps/oral-care/` (`scenes.js` all drawings as SVG functions, `data.js` the 12 phases of care, people, OHAT scale, situations, exercises, `teach.js`, `app.js` views; full lecture that follows the phases in `apps/guide/lecture/oral-care.js`; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/oral-care/tests/run.mjs`) |
| Falls and restraint | `/falls/` | `apps/falls/` (`scenes.js` all drawings as SVG functions, `data.js` the 12 phases of care, tests, room set-ups, people on the floor, Italian law, sources, `teach.js`, `app.js` views; full lecture that follows the phases in `apps/guide/lecture/falls.js`; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/falls/tests/run.mjs`) |
| Wounds and dressings | `/wounds/` | `apps/wounds/` (`scenes.js` all drawings as SVG functions, with the skin healing day by day, `data.js` the 12 phases of a dressing change, people, looks, dressing families, situations, exercises, `teach.js`, `app.js` views; full lecture in `apps/guide/lecture/wounds.js`; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/wounds/tests/run.mjs`) |
| Antiplatelets and anticoagulants | `/anticoagulants/` | `apps/anticoagulants/` (`figures.js` one injured vessel with its clotting cascade, used for the steps, the diseases and the drugs, plus drug cards, charts and icon grids, on top of `apps/falls/scenes.js` which `build.py` copies; `data.js` sources, 11 steps, 6 diseases, 14 drugs, the 12 phases of care, exercises and the two hand-written simulator stories, `teach.js`, `app.js` views; full lecture in `apps/guide/lecture/anticoagulants.js`; shell `kit.js`/`kit.css` from `apps/labs/`; test on the built site: `node apps/anticoagulants/tests/run.mjs`) |
| Hip and femur fractures | `/hip-fracture/` | `apps/hip-fracture/` (`scene.js` 3D stage: the bones of `/shoulder-hip/` loaded at run time, the right femur really cut along 14 fracture lines, fragments moved by muscles, vessels, capsule, seven implants assembled in steps, simulated X-ray view; `figures.js` SVG figures on top of `apps/falls/scenes.js`; `data.js` sources, mechanisms, fractures, implants, choice table, the 12 phases of care, exercises and two hand-written simulator stories, `teach.js`, `app.js` views; credits in `ATTRIBUTION-modello.md`; full lecture in `apps/guide/lecture/hip-fracture.js`; shell `kit.js`/`kit.css` from `apps/labs/`; test on the built site, with `shoulder-hip` built too: `node apps/hip-fracture/tests/run.mjs`) |
| Epileptic seizure | `/seizure/` | `apps/seizure/` (`figures.js` brain with the spreading discharge, scenes and icon grids, on top of the people in `apps/falls/scenes.js` which `build.py` copies; no flashing anywhere; `data.js` seizure types, the 12 phases of care, people, look-alikes, medicines and life, exercises, sources, `teach.js`, `app.js` views and the clock simulator; full lecture in `apps/guide/lecture/seizure.js`; shell `kit.js`/`kit.css` from `apps/labs/`; test on the built site: `node apps/seizure/tests/run.mjs`) |
| Dialysis and fistula | `/dialysis/` | `apps/dialysis/` (`scenes.js` all drawings as SVG functions: fistula arm, chest catheter, filter fibre, circuit, peritoneal exchange, `data.js` the choices, accesses, 12 phases of a session, peritoneal, ward and daily-life cards, exercises and session simulator, `teach.js`, `app.js` views and synthesised bruit; full lecture in `apps/guide/lecture/dialysis.js`; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/dialysis/tests/run.mjs`) |
| Before and after surgery | `/surgery/` | `apps/surgery/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/surgery/tests/run.mjs`) |
| Delirium, dementia and falls | `/delirium/` | `apps/delirium/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/delirium/tests/run.mjs`) |
| Flat foot | `/flatfoot/` | `apps/flatfoot/` (`feet.js` drawing pieces: foot from the side, behind, above, footprint, people in profile and from the front, on top of `scenes.js` from `apps/falls/`, which `build.py` copies; `figures.js` animated scenes as functions of a 0-1 progress; `data.js` sources, 3D states, topics made of steps with evidence strength, exercises, programmes, guided session; `teach.js`, `app.js` views; the first tab shows the `/foot/` model in a same-origin frame driven by `piede.esegui`; full lecture; test on the built site: `node apps/flatfoot/tests/run.mjs`) |
| Pain | `/pain/` | `apps/pain/` (`draw.js` signal journey, volume knob, scales, pump, epidural, on top of `scenes.js` from `apps/oral-care/` and `figures.js` from `apps/alzheimer-parkinson/`, which `build.py` copies; `data.js` topics made of steps, sources, shift simulator; `teach.js`, `app.js` views; full lecture in `apps/guide/lecture/pain.js`; shell `kit.js`/`kit.css` from `apps/labs/`; test on the built site: `node apps/pain/tests/run.mjs`) |
| Nutrition, PEG and artificial feeding | `/nutrition/` | `apps/nutrition/` (`figures.js` abdominal wall with the PEG, feeding routes, decision tree, parenteral bag, refeeding cell, on top of `scenes.js` from `apps/falls/`, which `build.py` copies; `data.js` 12 phases, PEG and vein topics, tree, exercises, sources; `teach.js`, `app.js` views; full lecture in `apps/guide/lecture/nutrition.js`; shell `kit.js`/`kit.css` from `apps/labs/`; test on the built site: `node apps/nutrition/tests/run.mjs`) |
| Isolation and resistant infections | `/isolation/` | `apps/isolation/` (`draw.js` chain of infection, particles in the air, resistance, the dressed nurse with visible contamination, rooms and pressure, germ cards, respirator, on top of `scenes.js` from `apps/oral-care/` and `figures.js` from `apps/alzheimer-parkinson/`, which `build.py` copies; `data.js` topics made of steps, sources, exercises; `teach.js`, `app.js` views and the free dress and undress simulator; full lecture in `apps/guide/lecture/isolation.js`; shell `kit.js`/`kit.css` from `apps/labs/`; test on the built site: `node apps/isolation/tests/run.mjs`) |
| Alzheimer's and Parkinson's | `/alzheimer-parkinson/` | `apps/alzheimer-parkinson/` (`figures.js` articulated people, brain drawings with a progression slider and the levodopa curve, on top of `apps/oral-care/scenes.js` which `build.py` copies; `data.js` topics made of steps, sources, exercises; `teach.js`, `app.js` views; full lecture in `apps/guide/lecture/alzheimer-parkinson.js`; shell `kit.js`/`kit.css` from `apps/labs/`; test on the built site: `node apps/alzheimer-parkinson/tests/run.mjs`) |
| Stroke: the first hours | `/stroke/` | `apps/stroke/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/stroke/tests/run.mjs`) |
| Sepsis: noticing in time | `/sepsis/` | `apps/sepsis/` (`data.js`, `teach.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/sepsis/tests/run.mjs`) |
| Tracheostomy and suctioning | `/trach/` | `apps/trach/` (`data.js`, `teach.js`, `why.js`, `app.js` views; shell `kit.js`/`kit.css` copied by `build.py` from `apps/labs/`, shared pieces in `apps/guide/care.js`; test on the built site: `node apps/trach/tests/run.mjs`) |
| Pressure injuries | `/pressure/` | `apps/pressure/` (`index.html` + `content.js` with all bilingual texts; test: `PAGE=apps/pressure/index.html node apps/procedures/tests/run.mjs apps/pressure/tests/t1.mjs`) |
| &nbsp;&nbsp;↳ lab: Surgical wounds, drains, leg ulcers | `/pressure/wounds/` | `apps/pressure/wounds/` (`lab.js` content, `app.js` views; page shell `apps/guide/lab.html`, listed in `LABS` in `build.py`; test: `node apps/pressure/wounds/tests/run.mjs`) |
| Nerves and spinal cord | `/nerves/` | `apps/nerves/` (`index.html` + `content.js`; shared shell `kit.js`/`kit.css`, same copy in `apps/handling/`; test: `apps/nerves/tests/t1.mjs`) |
| Spine and patient handling | `/handling/` | `apps/handling/` (`index.html` + `content.js` + `kit.js`/`kit.css`; loads `../skeleton/skeleton.glb` and `rig.json` from the Skeleton app; test: `apps/handling/tests/t1.mjs`) |
| Childbirth | `/birth/` | `apps/birth/` (`index.html` + `content.js` + `kit.js`/`kit.css`; `pelvis.glb` from TotalSegmentator CT, CC BY 4.0, rebuilt by `model/build_pelvis.py`, see `ATTRIBUTION-modello.md`; test: `apps/birth/tests/t1.mjs`) |
| Digestion | `/digestion/` | `apps/digestion/` (`index.html` + `content.js` + `kit.js`/`kit.css`, SVG only; test: `apps/digestion/tests/t1.mjs`) |
| Blood and urine tests | `/labs/` | `apps/labs/` (`index.html` + `content.js` tests and tubes, `panels.js` reports, `trends.js` repeated tests and ordering, `teach.js` lessons/cases/quiz/manual + `kit.js`/`kit.css`; test: `apps/labs/tests/t1.mjs`) |
| Diagnostic imaging | `/imaging/` | `apps/imaging/` (`engine.js` + `mods.js` techniques, `img1.js`/`img2.js` computer-drawn images, `cases.js`, `teach.js` + `kit.js`/`kit.css`; test: `apps/imaging/tests/t1.mjs`) |
| Understanding the hypothalamus | `/hypothalamus/` | `apps/hypothalamus/` (`figures.js` 27 SVG pictures with named zones, `quiz.js` 111 questions by picture, `gloss.js` glossary, `tabs.js` map of the nuclei, hormone axes and thermostat, `teach.js` cases, manual, sources; `app.js` and `sheet.js` come from `apps/kidney-explained/`; the lessons are the chapters of the full lecture in `apps/guide/lecture/hypothalamus.js`; test: `node apps/hypothalamus/tests/run.mjs`) |
| Understanding hormones | `/hormones/` | `apps/hormones/` (`figures.js` 30 SVG pictures with named zones and the cycle curves, `quiz.js` 127 questions by picture, `gloss.js` glossary, `tabs.js` glands to touch, hormone circuit to break with a bet before the answer, cycle day by day, mystery hormone game, `teach.js` cases, manual, sources; `app.js` and `sheet.js` come from `apps/kidney-explained/`; the lessons are the chapters of the full lecture in `apps/guide/lecture/hormones.js`; lecture and questions are generated from one text, `apps/hormones/testi/*.txt`, with `gen.py`; test: `node apps/hormones/tests/run.mjs`) |
| The central nervous system | `/cns/` | `apps/cns/` (`struct1-3.js` structures, `photos.js` images and pin positions, `credits.js` authors and licences, `work.js` activities/pathways/CSF, `clinic.js`, `teach.js`, `quiz.js`, `stage.js` zoomable photo and photo tests, `views.js` + `kit.js`/`kit.css`; photos from Wikimedia Commons, each with its own licence; tests: `node apps/cns/tests/data.mjs`, and `walk.mjs` with the `apps/procedures/tests/run.mjs` runner) |
| &nbsp;&nbsp;↳ lab: Glasgow and pupils | `/cns/glasgow/` | `apps/cns/glasgow/` (`lab.js` content, `app.js` views; page shell `apps/guide/lab.html`, listed in `LABS` in `build.py`; test: `node apps/cns/glasgow/tests/run.mjs`) |
| Histology for nurses | `/histology/` | `apps/histology/` (`slides.js` atlas texts and labels, `data.js` label positions and Wikimedia Commons credits, `teach.js` lessons/cases/quiz/manual, `rooms.js` the ten rooms, a look-first question for each photo and the look-alike pairs, `percorso.js` home page, room steps, structure hunt, quiz rounds with spaced review, settings, `aula.js`/`aula.css` narrated-lecture player, course in sequence, slide collection and mystery slide, `lec-a.js`/`lec-b.js` lectures and questions, `journey.js` opening question and explain-it-yourself prompt of each part, `finds.js` structures to find, other views in `index.html` + `kit.js`/`kit.css`; 94 freely licensed micrographs in `img/` with author and licence in each card and in the Atlas credits list; tests: `apps/histology/tests/t1.mjs`, `t2.mjs`, `t3.mjs`, `t4.mjs`, `finds.mjs`, `pins.mjs` contact sheets of every label) |
| Histology course (old Histology class) | `/histology-class/` | `site/histology-class/index.html`, a redirect to the Course section `/histology/#/corso` (old deep links still work) |

## Build and deploy

```bash
python3 build.py                 # the whole site in dist/   (or only some apps: python3 build.py skeleton heart)
git push        # on main: GitHub Actions builds everything and publishes it (.github/workflows/deploy.yml)
```

`build.py` copies `site/` (home page, images, favicon), builds each app into `dist/<app>/index.html`, sets English as the
default language, adds the meta tags for social previews and removes the AI assistant proxy (Skeleton and Body):
here users enter their own Anthropic or OpenAI key, saved only in their browser.
`?lang=it` (or `en`) in the address chooses the language of any app.

To update an app, replace its sources in `apps/<app>/`, then build and deploy. If the build stops with
«trovato N volte invece di 1» (found N times instead of 1), the app's code has changed at the point that `build.py` edits: adapt its
entry in `APPS`. To add an app: a folder in `apps/`, an entry in `APPS` (or `ANIM` for a translated animation), a
1200×630 image in `site/img/` with its thumbnail in `site/img/t/`, and a line in the right group of `site/index.html`.

### Guided path (`apps/guide/`)

A single engine gives every module a path in stages (read or listen → try → questions with explanations → cases) and the
links to the other modules. `build.py` copies it to `dist/guide/` and adds it at the end of every page.

- `guide.js`: engine and interface (shadow DOM, 🧭 button); progress in `localStorage` `oag-<app>`, read by the home page.
- `adapters.js`: how lessons, commands and cases start in each kind of module, and how to tell that they are finished.
- `names.js`: module names. `data/<app>.js`: stages, goals, questions `[question, [correct one first, …], explanation]`,
  `pick` to take questions from the module's quiz; without `stages` only the linked modules are shown. A new module
  must have its own file, otherwise the build stops.
- `apps/<app>/why.js` (nerves, digestion, birth, handling, pressure, labs, shoulder-hip): explanation and lesson for each
  question in `QUIZ`, **in the same order**: when you add a question, add its line too.
- `voice.js`: the same voice and speed in all modules (🎙️ button and panel with all the browser's voices); the choice is kept in `localStorage` `oa-voice`.
  Test: `node apps/guide/tests/voci.mjs [app …]`.
- Tests: `python3 -m http.server 8812 -d dist`, then `node apps/guide/tests/tutti.mjs [app …]` (`LANG_=en`, `W=390`,
  `SHOT=folder`) and `node apps/guide/tests/flussi.mjs`.

The home page (`site/index.html`) is in English, with the Italian texts in `data-it`: a single page, each module once,
in 7 groups by topic, with search (`data-k` = extra keywords). Thumbnails are 192×128, in `site/img/t/`.

Translations of the physiology animations: blocks `@@ / Italian text / == / English text` in
`apps/physiology/<app>.en.txt` and `comune.en.txt`; if an Italian text can no longer be found, the build stops.

### Tests and checks

```bash
npm ci && npx playwright-core install --only-shell chromium
python3 build.py && npm test        # every tests/run.mjs under apps/; only some: npm test -- falls wounds
npm run lint                        # ESLint, inline scripts of the pages included
```

On every push to `main` GitHub Actions runs the browser tests (`test.yml`, in parallel parts, software rendering) and ESLint (`lint.yml`).
The tests are skipped when only the home page (`site/`) or Markdown files change, or when the commit message contains `[no test]` (small text or style edits).
CodeQL (`codeql.yml`) and OpenSSF Scorecard (`scorecard.yml`) run once a week. None of them holds back the deploy.
Seven modules with real-time 3D (`bones`, `circulation`, `flatfoot`, `joints`, `muscles`, `peripheral-nerves`, `pulses`) need a graphics card and are left out there: run `npm test` on your computer before changing them. npm is used only for these tools: the site has no npm dependencies.

## Credits

- 3D anatomy: [Z-Anatomy](https://www.z-anatomy.com) (CC BY-SA 4.0), derived from
  [BodyParts3D](https://lifesciencedb.jp/bp3d/) © The Database Center for Life Science (CC BY-SA 2.1 JP).
  Details in `apps/skeleton/ATTRIBUTION-modello.md`, `apps/body/ATTRIBUTION-modello.md`, `apps/skeleton/LICENSE-Z-Anatomy.txt`.
  The 3D vertebrae come from BodyParts3D (credits in the app).
- Hip fractures: `apps/hip-fracture/ATTRIBUTION-modello.md` (BodyParts3D and Z-Anatomy).
- The circulatory system: `apps/circulation/ATTRIBUTION-modello.md` (Z-Anatomy).
- Pulses: `apps/pulses/ATTRIBUTION-modello.md` (BodyParts3D and Z-Anatomy, from Surface landmarks).
- The film of the skull openings: `apps/foramina/ATTRIBUTION-modello.md` (BodyParts3D and Z-Anatomy).
- Photos in Kidney & fluids: Wikimedia Commons, credits shown in the app.
- three.js (MIT).

## License

Original code: [MIT](LICENSE). Original texts, lessons, quizzes and images: public domain ([CC0 1.0](LICENSE-CC0.txt)).
3D models (Z-Anatomy / BodyParts3D, CC BY-SA), photos and three.js (MIT) keep their own licences: see [LICENSES.md](LICENSES.md).
