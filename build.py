#!/usr/bin/env python3
"""Costruisce il sito Open Nursing 3D in dist/ a partire dai sorgenti in apps/ e site/.

Uso:  python3 build.py [app ...]      (senza argomenti: tutto il sito)
Poi:  npx wrangler pages deploy dist --project-name open-nursing-3d --branch main --commit-dirty=true

- site/: home, immagini, favicon, _headers → copiati in dist/.
- apps/<app>/index.html: una pagina per app (Piede, Ginocchio, Cuore, Polmone, Paziente misterioso, Krebs, Cranio...).
  Le app con copia=True portano con sé gli altri file della cartella (modelli, foto);
  extra=[...] aggiunge file di altre app (handling usa skeleton.glb e rig.json dello Scheletro);
  dirs=[...] copia sottocartelle intere (histology: img/ con le micrografie).
- apps/skeleton e apps/body: sorgenti veri (index.html, modelli .glb, lezioni, i18n): build-sito.py li
  incorpora in una pagina unica.
- apps/catheter e apps/procedures: sorgenti veri (index.html, css/, js/, img/, tools/, tests/; erano i repository
  vernetto/simulatorecateterismo e vernetto/accessieprocedure, uniti qui con la loro storia): il loro
  tools/build-single.py li incorpora in una pagina unica.
- apps/physiology/<app>.it.html: le 5 animazioni di Fisiologia in italiano; build applica le traduzioni di
  <app>.en.txt + comune.en.txt: inglese in /<app>/, italiano in /<app>/it.html.

Modifiche fatte dal build:
- assistente AI (Scheletro, Corpo): niente proxy /api/ai: l'utente usa la propria chiave, salvata solo nel suo browser;
- inglese di default; ?lang=it (o en) nell'indirizzo sceglie la lingua in tutte le app (il sito del corso
  di Infermieristica di Aosta linka le app con ?lang=it);
- meta Open Graph / Twitter e canonical per le anteprime nei social;
- sitemap.xml e robots.txt per i motori di ricerca.
"""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
APPS_DIR = os.path.join(ROOT, 'apps')
DIST = os.path.join(ROOT, 'dist')
TR = os.path.join(APPS_DIR, 'physiology')   # animazioni di fisiologia: <app>.it.html + traduzioni (formato in comune.en.txt)
URL = 'https://open-nursing-3d.pages.dev'

AI_NO_PROXY = [("proxy:'/api/ai'", "proxy:''")]
# Scheletro e Corpo (i18n.js): inglese se non scelto altrimenti (?lang=it o scelta salvata), invece della lingua del browser
EN_DEFAULT_ATLANTI = [("(navigator.language||'it')", "'en'")]

APPS = {
    'foot': dict(lang_ls="('foot_lang', JSON.stringify(l))", img='foot.jpg',
                 title='Foot 3D – flatfoot, hallux valgus and gait',
                 desc='Interactive 3D foot: arches, windlass mechanism, gait, flatfoot and hallux valgus. 15 narrated lessons and a quiz. Free, in the browser. English and Italian.',
                 subs=[('xi.g("lang","it")==="en"?"en":"it"', 'xi.g("lang","en")==="it"?"it":"en"'),
                       ('localStorage.getItem("piede_"+n)', 'localStorage.getItem("foot_"+n)'),
                       ('localStorage.setItem("piede_"+n,', 'localStorage.setItem("foot_"+n,'),
                       ('<html lang="it">', '<html lang="en">'),
                       ('<title>Piede 3D</title>', '<title>Foot 3D</title>'),
                       ('<div id="carica">Sto montando il piede…</div>', '<div id="carica">Assembling the foot…</div>')]),
    'skeleton': dict(build='build-sito.py', img='skeleton.jpg',
                     title='Human Skeleton 3D – interactive skeleton in your browser',
                     desc='Interactive 3D human skeleton: 277 structures, joints to bend, skull opening, simulated fractures, knee lab, narrated lessons, quiz, typed and voice commands, AI assistant with your own key. English and Italian.',
                     subs=AI_NO_PROXY + EN_DEFAULT_ATLANTI),
    'body': dict(build='build-sito.py', img='body.jpg',
                 title='Human Body 3D – muscles, organs, vessels and nerves',
                 desc='Interactive 3D human body: 2212 structures, layered muscles, organs, heart and vessels, nervous system; origin, insertion, action and innervation; ten narrated lessons, quiz, sections. English and Italian.',
                 subs=AI_NO_PROXY + EN_DEFAULT_ATLANTI),
    'knee': dict(lang_ls="('gin_lingua', JSON.stringify(l))", img='knee.jpg',
                 title='Knee 3D – ligaments, menisci, injuries and clinical tests',
                 desc='Interactive 3D knee: kinematics from contact surfaces, 17 lessons, 38 simulated injuries (ligaments, menisci, Schatzker fractures), 10 clinical tests, quiz. English and Italian.',
                 subs=[('Xe.g("lingua","it")', 'Xe.g("lingua","en")'),
                       ('<html lang="it">', '<html lang="en">'),
                       ('<title>Ginocchio 3D</title>', '<title>Knee 3D</title>'),
                       ('<div id="carica">Sto montando il ginocchio…</div>', '<div id="carica">Assembling the knee…</div>')]),
    'shoulder-hip': dict(lang_ls="('shoulderhip-lang', l)", copia=True, img='shoulder-hip.jpg',
                         title='Shoulder and hip 3D – dislocations, hip fracture and joint replacement',
                         desc='Interactive 3D shoulder and hip: scapulohumeral rhythm, rotator cuff, labrum and capsule; anterior dislocation with Bankart and Hill-Sachs, impingement, cuff tear, humerus and clavicle fractures; femoral neck fractures by Garden grade with the retinacular vessels that tear, trochanteric and subtrochanteric fractures with shortening and external rotation measured on the model; screws, nail, sliding hip screw, hemiarthroplasty, total hip and reverse shoulder replacement; a game on everyday moves that dislocate a hip prosthesis. 16 narrated lessons, 13 clinical tests, nursing care, cases and a quiz. English and Italian.',
                         subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                               ('<html lang="it">', '<html lang="en">'),
                               ('<title>Spalla e anca 3D</title>', '<title>Shoulder and hip 3D</title>'),
                               ('<div id="ld">Sto montando spalla e anca…</div>', '<div id="ld">Assembling shoulder and hip…</div>')]),
    'cranium': dict(lang_ls="('cranium-lang', l)", copia=True, img='cranium.jpg', dirs=['img'],
                    title='Inside the skull – bones, sutures, fossae and foramina in 3D',
                    desc='A 3D skull to open, cut, turn over and take apart: 200 structures with position, relations and clinical meaning, 38 openings with the nerves and vessels crossing them, the 12 cranial nerves traced from inside out, the newborn skull with its fontanelles. 16 narrated lessons, find it on the skull, practical exam, nerve matching, cases and a 99-question quiz. English and Italian.',
                    subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                          ('<html lang="it">', '<html lang="en">'),
                          ('<title>Dentro il cranio – ossa, suture, fosse e fori in 3D</title>', '<title>Inside the skull – bones, sutures, fossae and foramina in 3D</title>')]),
    # usa motore e modello di cranium (../cranium/), che quindi va pubblicato insieme
    'foramina': dict(lang_ls="('foramina-lang', l)", copia=True, img='foramina.jpg',
                     title='The film of the skull openings – foramina, nerves and vessels in 3D',
                     desc='A narrated film on a 3D skull: 23 foramina, canals and fissures light up one by one and every nerve, artery and vein is seen running through its own. One image to remember for each opening, a recap with a pause after every chapter, a grand tour, 261 questions both ways with spaced repetition and a summary table with columns to cover. English and Italian.',
                     subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                           ('<html lang="it">', '<html lang="en">'),
                           ('<title>Il film dei fori – fori e fessure del cranio in 3D</title>', '<title>The film of the skull openings – foramina and fissures in 3D</title>')]),
    'cns': dict(lang_ls="('cns-lang', l)", copia=True, dirs=['img'], img='cns.jpg',
                title='The central nervous system – real photographs of brain, brainstem, cerebellum and spinal cord',
                desc='An atlas of 74 images, mostly photographs of real human specimens, with 183 structures: lobes, functional areas, basal nuclei, diencephalon, brainstem, cerebellum, spinal cord, meninges, ventricles and vessels. Which area works when you speak or move, pathways to follow and cut, the CSF route, stroke, haemorrhage and raised pressure. 12 narrated lessons, practical exam on the photos, cases and a 127-question quiz. English and Italian.',
                subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                      ('<html lang="it">', '<html lang="en">'),
                      ('<title>Il sistema nervoso centrale</title>', '<title>The central nervous system</title>')]),
    'heart': dict(lang_ls="('cuore.lang', l)", img='heart.jpg',
                  title='Heart 3D – a beating heart lab: ECG, arrhythmias, infarction, valves',
                  desc='A beating heart in section and 3D with live pressures, valve states, heart sounds, 12-lead ECG and pressure traces. 18 arrhythmias with CPR and defibrillation, infarctions, valve diseases, 12 narrated lessons, quiz. English and Italian.',
                  subs=[('hn.get("lang")==="en"', 'hn.get("lang")!=="it"'),
                        ('<html lang="it">', '<html lang="en">'),
                        ('<title>Cuore 3D</title>', '<title>Heart 3D</title>'),
                        ('document.title="Cuore 3D"', 'document.title=eA("Cuore 3D","Heart 3D")')]),
    'lung': dict(lang_ls="('polmone.lang', l)", img='lung.jpg',
                 title='Lung 3D – a breathing lab: mechanics, blood gases, breath sounds',
                 desc='A breathing chest in section, in 3D and down to the alveolus, with live pressures, volumes, blood gases and breath sounds. 15 lung conditions, oxygen and ventilation, drugs, chest drain, spirometry, 12 narrated lessons, quiz. English and Italian.',
                 subs=[('yt.get("lang")==="en"', 'yt.get("lang")!=="it"'),
                       ('<html lang="it">', '<html lang="en">'),
                       ('<title>Polmone 3D</title>', '<title>Lung 3D</title>')]),
    'patient': dict(lang_ls="('pm-lang', l)", copia=True, img='patient.jpg',
                    title='Mystery Patient – emergency room simulation',
                    desc='Emergency room simulation with 29 random conditions: examine, ask, order tests, treat, diagnose, then debrief with a score and hand over to the doctor with SBAR. English and Italian.',
                    subs=[("lang=localStorage.getItem('pm-lang')||'it'", "lang=localStorage.getItem('pm-lang')||'en'"),
                          ('<html lang="it">', '<html lang="en">'),
                          ('<title>Paziente misterioso</title>', '<title>Mystery patient</title>')]),
    'bones': dict(lang_ls="('bones-lang', l)", copia=True, img='bones.jpg',
                  extra=['apps/skeleton/skeleton.glb', 'apps/skeleton/rig.json', 'apps/skeleton/feats.json'],
                  title='One bone at a time – look, listen and guess the bone in 3D',
                  desc='One 3D bone at a time, with a voice explaining where it is, its parts, joints, muscles, how to tell right from left and what matters in nursing care, while each named part lights up. Then a game: guess the bone from a random angle, and turning it costs points. 62 bones, three levels, review of mistakes. English and Italian.',
                  subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                        ('<html lang="it">', '<html lang="en">'),
                        ('<title>Un osso alla volta</title>', '<title>One bone at a time</title>')]),
    'vertebrae': dict(lang_ls="('vertLang', l)", copia=True, img='vertebrae.jpg',
                      title='Name that vertebra – a 3D osteology game',
                      desc='Real 3D vertebrae from C1 to the sacrum: rotate each one, guess which it is, then read its card with the key features and a clinical note. 10-round game or free exploration, optional narrator voice. English and Italian.',
                      subs=[("(navigator.language||'it').toLowerCase().startsWith('it')?'it':'en'", "'en'"),
                            ('<html lang="it">', '<html lang="en">'),
                            ('<title>Riconosci la vertebra</title>', '<title>Name that vertebra</title>')]),
    'skull': dict(lang_ls="('skullLang', l)", copia=True, img='skull.jpg',
                  title='Rebuild the skull – a cranial bones puzzle',
                  desc='Drag the bones of the skull from the tray to their place, in lateral and frontal view; then explore the sutures, the bregma, lambda, pterion and asterion, and take a quiz by clicking the right bone. Hints, guide outlines and a talking skull. English and Italian.',
                  subs=[("(navigator.language||'it').toLowerCase().startsWith('it')?'it':'en'", "'en'"),
                        ('<html lang="it">', '<html lang="en">'),
                        ('<title>Rimonta il cranio</title>', '<title>Rebuild the skull</title>')]),
    'krebs': dict(lang_ls="('krebs-set', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('krebs-set') || '{}'), {lang: l})))", copia=True, img='krebs.jpg',
                  title='The Krebs cycle, animated',
                  desc='An animated, narrated lesson on the Krebs (citric acid) cycle: cartoon molecules travel around the wheel inside the mitochondrion, enzymes chomp, electron taxis carry NADH and FADH2. Chapters, subtitles, a clinical section on lactate and thiamine, an ordering game, a quiz and a glossary. English and Italian.',
                  subs=[("speed:1,lang:'it'", "speed:1,lang:'en'"),
                        ('<html lang="it">', '<html lang="en">'),
                        ('<title>Ciclo di Krebs animato</title>', '<title>The Krebs cycle, animated</title>')]),
    'kidney': dict(lang_ls="('kidney-lang', l)", copia=True, img='kidney.jpg',
                   title='Kidney & fluids – the nephron, with filtration worked out live',
                   desc='Start from the big picture: what goes into the kidney, what comes out, and the four blocks in between. Then go from the kidney section down to a single nephron: change blood pressure, ADH, aldosterone or add a diuretic and watch filtration, urine output, sodium and potassium move in real time. Animated glomerular filtration, transporters you can click, nine narrated lessons, five clinical cases (dehydration, kidney failure, obstruction, heart failure, SIADH) and a quiz. A rotatable 3D model of the kidneys and urinary tract with labelled parts, real specimen photos and micrographs. Basic and advanced levels, each with a step-by-step path. English and Italian.',
                   subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                         ('<html lang="it">', '<html lang="en">'),
                         ('<title>Rene e liquidi – dal rene al nefrone</title>', '<title>Kidney &amp; fluids – from the kidney to the nephron</title>')]),
    'pressure': dict(lang_ls="('pressure-lang', l)", copia=True, img='pressure.jpg',
                     title='Pressure injuries – load points, time and stages 1–4',
                     desc='A small interactive nursing manual on pressure injuries: load points in seven positions, a 24-hour shift simulator where pressure, time, surface and Braden score decide the skin, skin sections for stages 1–4, deep tissue injury and unstageable, a blanching test, Braden calculator, SSKIN, dressing choice, voice-guided lessons, clinical cases and a quiz. English and Italian.',
                     subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                           ('<html lang="it">', '<html lang="en">'),
                           ('<title>Lesioni da pressione – punti di carico, tempo, stadi</title>', '<title>Pressure injuries – load points, time, stages</title>')]),
    'nerves': dict(lang_ls="('nerves-lang', l)", copia=True, img='nerves.jpg',
                   title='Nerves and spinal cord – lesions, reflexes, disc herniation, stroke',
                   desc='Cut the spinal cord or a peripheral nerve at a chosen level and see what no longer moves or feels on a dermatome and myotome body map. Cord syndromes (complete, Brown-Séquard, central, anterior, cauda equina), ten nerves, six reflexes with the hammer and spinal shock, disc herniation by root, stroke by arterial territory. Voice-guided lessons, clinical cases, a quiz and a manual. English and Italian.',
                   subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                         ('<html lang="it">', '<html lang="en">'),
                         ('<title>Nervi e midollo – lesioni, riflessi, ernia, ictus</title>', '<title>Nerves and spinal cord – lesions, reflexes, disc, stroke</title>')]),
    'handling': dict(lang_ls="('handling-lang', l)", copia=True, img='handling.jpg',
                     extra=['apps/skeleton/skeleton.glb', 'apps/skeleton/rig.json'],
                     title='Spine and patient handling – load on the discs',
                     desc='The 3D skeleton of a carer moving a patient up the bed, transferring to a wheelchair, getting a patient up from the floor or lifting a load: a live biomechanical model shows L5–S1 disc compression against the NIOSH limits, the right way and the wrong way. Sliders for height, distance, load, knees, back and twist, handling aids, voice-guided lessons, cases, a quiz and a manual. English and Italian.',
                     subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                           ('<html lang="it">', '<html lang="en">'),
                           ('<title>Colonna e movimentazione – il carico sui dischi</title>', '<title>Spine and patient handling – load on the discs</title>')]),
    'birth': dict(lang_ls="('birth-lang', l)", copia=True, img='birth.jpg',
                  title='Childbirth – the passage of the baby through the pelvis',
                  desc='A real female pelvis rebuilt from CT (TotalSegmentator, CC BY 4.0) and a fetal head going through it: engagement, descent, flexion, internal rotation, extension, restitution and delivery of the shoulders, with station and diameters measured on the model. Occiput posterior, brow and face presentations, birth positions that open the outlet, fetal skull sutures and fontanelles, a vaginal-examination position game, stages of labour and nursing care, emergencies. Voice-guided lessons, cases, a quiz and a manual. English and Italian.',
                  subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                        ('<html lang="it">', '<html lang="en">'),
                        ('<title>Parto – il passaggio del feto nel bacino</title>', '<title>Childbirth – the passage through the pelvis</title>')]),
    'digestion': dict(lang_ls="('digestion-lang', l)", copia=True, img='digestion.jpg',
                  title='Digestion – the journey of a mouthful, peristalsis, enzymes, stomas',
                  desc='Follow a mouthful from mouth to anus: time spent in each segment, pH, how much of each nutrient is broken down and absorbed, how much fluid passes; meals and conditions (proton pump inhibitor, pancreatic insufficiency, blocked bile). Swallowing phases and dysphagia, peristalsis, segmentation, mass movements and paralytic ileus with vagal tone and opioids. A test tube with nine digestive enzymes, pH, temperature and bile. Stomas: ileostomy and colostomy, output and appliances, how a stoma should look and its complications, cutting the baseplate, changing the pouch. Voice-guided lessons with voice and speed choice, cases, a quiz and a manual. English and Italian.',
                  subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                        ('<html lang="it">', '<html lang="en">'),
                        ('<title>Digerente – il viaggio del boccone</title>', '<title>Digestion – the journey of a mouthful</title>')]),
    'labs': dict(lang_ls="('labs-lang', l)", copia=True, img='labs.jpg',
                 title='Blood and urine tests – reading a lab report like a detective',
                 desc='Twenty-two lab reports to interpret, from iron-deficiency anaemia to septic shock, ketoacidosis, haemolysed potassium and rhabdomyolysis: tap every value to learn what it measures and why it is abnormal here, decide what is wrong and follow the reasoning step by step, with the nursing actions. Tests repeated over hours and days (heart attack markers, ketoacidosis treatment, gastrointestinal bleeding, sepsis, pancreatitis, hyperkalaemia), a game where you order the right tests for a clinical suspicion and fill the tubes in the correct order of draw, a dictionary of 85 tests with tubes and pre-analytical errors. Voice-guided lessons, cases, a quiz and a manual. English and Italian.',
                 subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                       ('<html lang="it">', '<html lang="en">'),
                       ('<title>Esami del sangue e delle urine – leggere un referto</title>', '<title>Blood and urine tests – reading a lab report</title>')]),
    'imaging': dict(lang_ls="('imaging-lang', l)", copia=True, img='imaging.jpg',
                 title='Diagnostic imaging – reading MRI, CT, X-ray, ultrasound, PET and more',
                 desc='Fifteen imaging techniques for nurses: MRI, CT, X-ray, ultrasound, colour Doppler, PET, SPECT, DXA, mammography, angiography, fluoroscopy, scintigraphy, panoramic dental X-ray, endoscopy and thermography. Over eighty computer-drawn demonstration images you can adjust as on the monitor (CT windows in Hounsfield units, MRI sequences, ultrasound gain and frequency, Doppler scale and aliasing, PET SUV scale, digital subtraction, fluoroscopy pulse rate), "where to look" tours, normal-versus-abnormal comparison and "find the finding" exercises. A card per technique with physics, indications, contraindications, patient preparation and the nursing role before, during and after, a comparison table, doses in days of natural background, radiation protection, clinical cases, a long quiz and a manual. English and Italian.',
                 subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                       ('<html lang="it">', '<html lang="en">'),
                       ('<title>Diagnostica per immagini – leggere le immagini</title>', '<title>Diagnostic imaging – reading the images</title>')]),
    'histology': dict(lang_ls="('histology-lang', l)", copia=True, dirs=['img'], img='histology.jpg',
                 title='Histology for nurses – tissues under the microscope',
                 desc='The four basic tissues and the organs they build, on 94 real freely licensed micrographs from Wikimedia Commons with 200 labelled structures. A map of ten rooms leads the way, and each room is a small journey: a curious question to guess at, a voice-narrated lesson, structures to hunt for on the photo, an explanation in your own words and a short check. Prefer to just watch? The Course plays eleven narrated lessons in a set order, one after another. A virtual microscope that asks you to look before you read, an identification game and 18 pairs of look-alike tissues; build and classify epithelia; a differential white-cell count on real blood-smear cells with interpretation; skin layers and where the needle ends for intradermal, subcutaneous and intramuscular injections; wound healing. Clinical cases (biopsy handling, febrile neutropenia, injections, pressure wounds, Barrett\'s, coeliac disease, intubation), a quiz of over 200 questions in short rounds with spaced review and a manual. English and Italian.',
                 subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                       ('<html lang="it">', '<html lang="en">'),
                       ('<title>Istologia per infermieri – i tessuti al microscopio</title>', '<title>Histology for nurses – tissues under the microscope</title>')]),
    'anatomy': dict(lang_ls="('anatomy-lang', l)", copia=True, dirs=['img'], img='anatomy.jpg',
                 title='Anatomy sprint – 13 narrated anatomy modules for nurses',
                 desc='The whole of human anatomy and physiology for nursing in 13 quick modules, from body organisation, tissues and skin to bones, muscles, nervous system, senses, hormones, blood and heart, immunity, breathing, digestion, kidney and reproduction. Every module has voice-narrated flash cards on freely licensed illustrations (OpenStax, Blausen, Gray) with zoom, a nursing tip and an instant check; four games (match the pairs, put in order, true-or-false blitz, what is it?) and a 20-question quiz with explanations. XP, levels, daily streak, stars and a review deck of the questions you got wrong. English and Italian.',
                 subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                       ('<html lang="it">', '<html lang="en">'),
                       ('<title>Anatomia lampo – 13 moduli narrati per infermieri</title>', '<title>Anatomy sprint – 13 narrated anatomy modules for nurses</title>')]),
    'catheter': dict(single='tools/build-single.py', img='catheter.jpg',
                     title='Urinary catheter – insertion simulator, daily care and removal',
                     desc='Practise urinary catheter insertion in men and women: equipment, catheter choice, patient preparation and asepsis, anatomy, then advance the catheter with a live resistance gauge (penoscrotal and bulbar curves, sphincter, prostate). Four clinical scenarios, scored assessment. Then the whole life of the catheter in seven stages: after insertion, daily care, checks, problems, long term and home, step-by-step removal and the hours afterwards, with 53 illustrated cards, ten exercises, six cases, a 50-question quiz and a full narrated lecture. English and Italian.',
                     subs=[("(navigator.language||'it').toLowerCase().startsWith('it')?'it':'en'", "'en'"),
                           ('<html lang="it">', '<html lang="en">'),
                           ('<title>Virtual Catheter Trainer – Simulatore di cateterismo vescicale</title>', '<title>Virtual Catheter Trainer – Urinary catheterisation simulator</title>')]),
    'nasogastric': dict(single='tools/build-single.py', img='nasogastric.jpg',
                        title='Nasogastric tube – illustrated procedure and simulator',
                        desc='Learn to place, check and care for a nasogastric tube: 24 illustrated steps, an anatomical section that swallows, ten virtual exercises (NEX measurement, swallow timing, pH strips, X-rays, mistakes to spot, calculations, quiz) and four simulated patients with a scored assessment. English and Italian.',
                        subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                              ('<html lang="it">', '<html lang="en">'),
                              ('<title>Sondino nasogastrico – procedura illustrata e simulatore</title>', '<title>Nasogastric tube – illustrated procedure and simulator</title>')]),
    'procedures': dict(single='tools/build-single.py', img='procedures.jpg',
                       title='Access & procedures – nursing procedures on 3D anatomy',
                       desc='Venepuncture, radial arterial blood gas, ventrogluteal intramuscular injection and nasogastric tube on real 3D anatomy with transparent skin: move the needle or the tube and see every layer you cross. Wrong site or angle and you hit the artery or the nerve. Equipment with photos, sequences, scored assessment. English and Italian.',
                       subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                             ('<html lang="it">', '<html lang="en">'),
                             ('<title>Accessi e procedure – simulatore di procedure infermieristiche</title>', '<title>Access &amp; procedures – nursing procedure simulator</title>')]),
}


def pratica(key, it, en, desc, **k):
    """Moduli di pratica infermieristica: index.html + content/app/teach/why.js, ossatura kit.js presa da apps/labs (una copia sola nel repo)."""
    return dict(lang_ls=f"('{key}-lang', l)", copia=True, img=key + '.jpg', title=en, desc=desc + ' Voice-guided lessons, cases, a quiz with explanations and a manual with sources. English and Italian.',
                extra=['apps/labs/kit.js', 'apps/labs/kit.css'] + k.pop('extra', []),
                subs=[("(navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en'", "'en'"),
                      ('<html lang="it">', '<html lang="en">'), (f'<title>{it}</title>', f'<title>{en}</title>')], **k)


APPS.update({
    'vitals': pratica('vitals', 'Parametri vitali e NEWS2', 'Vital signs and NEWS2',
                      'Inflate the cuff and listen for the Korotkoff sounds, count pulse and breaths, read saturation and temperature, choose a pain scale, work out the NEWS2 score and decide who to call.'),
    'dosage': pratica('dosage', 'Dosaggi e infusioni', 'Doses and infusions',
                      'Doses, dilutions, mL per hour and drops per minute with ever-new numbers and worked solutions; draw up a syringe, set a pump and a roller clamp, see what a decimal-point error does.'),
    'hands': pratica('hands', 'Mani, guanti e isolamenti', 'Hands, gloves and isolation',
                     'The five moments in an interactive room, fluorescent contamination, putting on and taking off protective equipment in the right order, standard, contact, droplet and airborne precautions.'),
    'meds': pratica('meds', 'Somministrare i farmaci', 'Giving medicines',
                    'Compare prescription, wristband and package and find the error; the safe path from prescription to record; needle angle and depth for each route, injection sites.'),
    'cannula': pratica('cannula', 'Accesso venoso e infusione', 'Venous access and infusion',
                       'Choose vein and gauge, insert a cannula in a real 3D arm, follow the procedure in order, recognise phlebitis, infiltration and extravasation.',
                       extra=['apps/procedures/js/vendor/three.min.js', 'apps/procedures/js/model.arm.js', 'apps/procedures/js/engine3d.js']),
    'bls': pratica('bls', 'BLSD: rianimazione e defibrillatore', 'BLS and AED',
                   'Recognise cardiac arrest, compress in rhythm with the space bar, place the AED pads and act in the right order.'),
    'transfusion': pratica('transfusion', 'Trasfusione sicura', 'Safe transfusion',
                           'ABO and Rh compatibility in the test tube, the bedside identity check, recognising a transfusion reaction and what to do first.'),
    'glucose': pratica('glucose', 'Glicemia, insulina e ipoglicemia', 'Glucose, insulin and hypoglycaemia',
                       'Measure capillary glucose and judge whether to trust it, see how meals, insulin and exercise shape the curve, choose injection sites and needles, rescue four patients with hypoglycaemia.'),
    'first-aid': pratica('first-aid', 'Primo soccorso', 'First aid',
                         'From the moment you see someone on the ground to the hospital handover: scene safety, the 112 call, ABCDE priorities, nine illustrated techniques, twelve timed scenes to solve, 37 quick-reference emergency cards, burn size, oxygen and ATMIST.',
                         ),
    'landmarks': pratica('landmarks', 'I punti di repere', 'Surface landmarks',
                         'A 3D body to palpate: 49 surface landmarks, each with the bone to start from, the path of the finger, what you feel and what lies beneath. Injection sites, pulses, veins, ECG leads, chest drain, lumbar puncture, intraosseous access. Click on the skin and see how many centimetres off you are.'),
    'elbow': pratica('elbow', 'Il gomito', 'The elbow',
                     'The elbow joint in 3D: bend it, turn the palm, light up the muscles at work, open ligaments, nerves and vessels one by one, then see supracondylar, radial head and olecranon fractures, posterior dislocation, pulled elbow, compartment syndrome, tennis elbow, bursitis and biceps tear. With the neurovascular check of the hand.'),
    'hand': pratica('hand', 'La mano', 'The hand',
                    'The hand and wrist in 3D: close the fist, bring the thumb to each finger, try six everyday grips, look into the carpal tunnel cut in half. Scaphoid, wrist and boxer\'s fractures, fight bite, tendon cuts, mallet and trigger finger, De Quervain, Dupuytren, sheath infection, nerve injuries. With tendon and nerve tests, the Allen test, stuck ring and amputated finger.'),
    'jaw': pratica('jaw', 'La mandibola', 'The jaw',
                   'The jaw and the temporomandibular joint in 3D: watch the condyle turn and then slide, the disc click or lock, dislocation and its reduction, condyle, angle and double fractures. Jaw thrust and the airway, wired teeth, how to measure mouth opening.'),
    'syncope': pratica('syncope', 'Svenimento nell\'anziano', 'Fainting in older people',
                       'Why an older person faints after a meal, in the heat or on standing; first response for six people, red flags that point to the heart, rhythm strips, the lying and standing blood pressure test and the meal diary.'),
    'delirium': pratica('delirium', 'Delirium, demenza e cadute', 'Delirium, dementia and falls',
                            'Tell delirium from dementia and depression with the 4AT, make a room safe, prevent falls and find alternatives to restraint, assess a person after a fall.'),
    'sepsis': pratica('sepsis', 'Sepsi: accorgersi in tempo', 'Sepsis: noticing in time',
                          'A patient who gets worse hour by hour: spot the change, call, and do the first things in order: lactate, cultures, antibiotic, fluids.'),
    'stroke': pratica('stroke', 'Ictus: le prime ore', 'Stroke: the first hours',
                          'Recognise a stroke, fix the onset time, follow the stroke pathway, screen swallowing before the first sip, position and monitor.'),
    'surgery': pratica('surgery', 'Prima e dopo l\'intervento', 'Before and after surgery',
                           'Preparation, the surgical safety checklist, recovery room, then bleeding, pain, clots and the first time out of bed.'),
    'dysphagia': pratica('dysphagia', 'Disfagia e pasto assistito', 'Dysphagia and assisted meals',
                             'Water swallow test, food and fluid textures, posture at the table, mouth care and the signs of aspiration.'),
    'oral-care': pratica('oral-care', 'Igiene della bocca', 'Mouth care',
                         'Clean the mouth of someone who cannot do it alone, phase by phase: assess, prepare, position, brush, dentures, suction, moisten, record, teach. For people who are bedridden, dysphagic, unconscious, intubated or on oxygen. OHAT scale, dementia and refusal, mucositis, thrush, jaw osteonecrosis, end of life.',
                         extra=['apps/oral-care/scenes.js']),
    'alzheimer-parkinson': pratica('alzheimer-parkinson', 'Alzheimer e Parkinson', "Alzheimer's and Parkinson's",
                                   'What happens in the brain, how to recognise the two diseases and what to do every day: levodopa on time, medicines to avoid, talking, washing, meals, freezing of gait, sleep, behaviour read as a need, hospital, family and end of life. Includes Lewy body dementia.',
                                   extra=['apps/oral-care/scenes.js']),
    'falls': pratica('falls', 'Cadute e contenzione', 'Falls and restraint',
                     'Why people fall, assessment with gait, chair and standing blood pressure tests, a safe room, bed rails, what to do step by step when someone is on the floor, and restraint: harms, alternatives, Italian law and surveillance.',
                     extra=['apps/falls/scenes.js']),
    'wounds': pratica('wounds', 'Ferite e medicazioni', 'Wounds and dressings',
                      'Watch a wound close day by day, then follow the twelve phases of a dressing change with five people: cause, pain, clean or sterile technique, removal, cleansing, assessment with TIMERS, infection and swab, debridement, choice, application, compression or offloading, record. Ten dressing families, stitches and staples, dehiscence and evisceration, leg ulcers, diabetic foot, skin tears, small burns, moisture damage, malignant wounds.',
                      extra=['apps/wounds/scenes.js']),
    'seizure': pratica('seizure', 'Crisi epilettica', 'Epileptic seizure',
                       'See a discharge spread across the brain and what you see from outside, then follow the twelve phases of care with four people: time, head, what not to do, when to call, the ward, five minutes and beyond, recovery position, waking, record, teaching. Look-alikes, febrile seizures, eclampsia, medicines, valproate, driving in Italy, water, school, SUDEP and stigma. A simulator with a clock. No flashing animations.',
                       extra=['apps/falls/scenes.js']),
    'anticoagulants': pratica('anticoagulants', 'Antiaggreganti e anticoagulanti', 'Antiplatelets and anticoagulants',
                              'Watch a clot form step by step, break one part at a time to meet haemophilia, von Willebrand disease and thrombophilia, and see where each drug acts on the same picture. Fourteen drug cards from aspirin to DOACs and tranexamic acid, the vitamin K cycle, twelve phases of care: checks, heparin injection and infusion, INR, falling platelets, bleeding signs, head injury, missed doses, food, dentist and stents, antidotes, going home. Target, antidote and INR drills, two people to follow.',
                              extra=['apps/falls/scenes.js']),
    'diabetes': pratica('diabetes', 'Cura della persona con diabete', 'Caring for a person with diabetes',
                        'Watch insulin open the cell door and see what changes in type 1, type 2 and pregnancy. Diagnosis and personal goals, food and carbohydrates, movement, seven families of medicines, insulin profiles, pen, pump and sensor. Hypoglycaemia awake and unconscious, ketoacidosis, hyperosmolar state, sick days. The foot exam with the monofilament, eyes, kidneys, nerves, a calendar of checks. On the ward: basal-bolus, fasting, steroids, tube feeding, discharge with teach-back, older people, pregnancy, driving, travel. Examine five pairs of feet, count carbohydrates, rotate sites, follow two people.',
                        extra=['apps/falls/scenes.js']),
    'basic-care': pratica('basic-care', 'Cure di base', 'Basic care',
                          'Give a bed bath in thirteen phases with one part uncovered at a time, also to people with dementia or a weak side. Move shoulder, elbow, hip, knee and ankle passively, assisted or actively and learn where to stop. Watch what immobility does to nine organs from day 0 to day 14. Collect midstream, catheter and 24-hour urine and sputum. Practise: how far, a day against immobility, check the sample.',
                          extra=['apps/falls/scenes.js', 'apps/nutrition/figures.js']),
    'nutrition': pratica('nutrition', 'Nutrizione, PEG e nutrizione artificiale', 'Nutrition, PEG and artificial feeding',
                         'Notice who eats too little at any weight, help with meals, enrich food, record intake, choose the route with a decision tree, consent and end of life. Look inside the abdominal wall: PEG disc, daily care, flushes, medicines, blockage, leaks, buried bumper, accidental removal. Parenteral bags, asepsis, refeeding syndrome, connectors. Practise: check the line, a day of meals.',
                         extra=['apps/falls/scenes.js']),
    'pain': pratica('pain', 'Dolore', 'Pain',
                    'Follow a signal from skin to brain, tell nociceptive, neuropathic, nociplastic, referred and phantom pain apart, assess it at rest and moving, also in children, dementia and intubated people, and treat it safely: the WHO ladder and its critics, paracetamol, NSAIDs, opioids, sedation before slow breathing, naloxone, PCA, epidural, patches, cold, heat, distraction, TENS. A shift to run: assess, act, reassess.',
                    extra=['apps/oral-care/scenes.js', 'apps/alzheimer-parkinson/figures.js']),
    'kidney-explained': pratica('kidney-explained', 'Il rene capito davvero', 'Understanding the kidney',
                                'The kidney explained along a single thread: filter almost everything, then take back what is needed. Eighteen simple pictures, from the filter and its three pressures to the sodium pump, the loop of Henle, aldosterone and ADH, clearance, haemorrhage and two numbers to read at the bedside, with 87 questions that make you think.'),
    'hypothalamus': pratica('hypothalamus', "L'ipotalamo capito davvero", 'Understanding the hypothalamus',
                            'The hypothalamus explained along a single thread: measure, compare, correct. Twenty-seven simple pictures on what it does: temperature and fever, thirst and ADH, hunger and weight, body clock and sleep, stress and steroids, reproduction, the pituitary and its feedback loops, with 111 questions. A map of ten nuclei to touch, hormone axes to break, a thermostat that tells fever from heat stroke.',
                            extra=['apps/kidney-explained/app.js', 'apps/kidney-explained/sheet.js']),
    'hormones': pratica('hormones', 'Gli ormoni capiti davvero', 'Understanding hormones',
                        'Hormones as messages in the blood: who sends them, to whom, to do what and who stops them. Thirty simple pictures on receptors, feedback loops, hypothalamus and pituitary, thyroid, growth hormone, prolactin and oxytocin, ADH, adrenal, insulin and glucagon, calcium, the menstrual cycle and pregnancy, with 127 questions. Break a hormone axis and bet on who goes up, move through the cycle day by day, guess the mystery hormone.',
                        extra=['apps/kidney-explained/app.js', 'apps/kidney-explained/sheet.js']),
    'flatfoot': pratica('flatfoot', 'Piede piatto', 'Flat foot',
                        'Flat feet from causes to return to sport: a moving 3D foot and leg, flexible or rigid, tibialis posterior and Charcot, assessment and red flags, animated step-by-step foot exercises, shoes and orthoses with honest evidence, rehabilitation of the whole leg in phases with criteria and a pain rule, and a programme to build for a runner, a painful tendon and a numb diabetic foot.',
                        extra=['apps/falls/scenes.js']),
    'hip-fracture': pratica('hip-fracture', 'Frattura del femore', 'Hip and femur fractures',
                              'Why an older hip breaks and how it is treated, in 3D: trabeculae and osteoporosis, blood to the femoral head, the sideways fall, seven mechanisms with muscles moving real fragments. Eleven fractures as bone or simulated X-ray, Garden and Pauwels, seven implants built step by step from screws to total replacement, how to choose, timing, traction and care without surgery. Twelve phases from the floor to home: pain and nerve block, blood thinners, fasting, skin, delirium, cement, first steps, clots, food, bone protection, honest prognosis. X-ray, implant and priority drills, two people to follow.',
                              extra=['apps/falls/scenes.js']),
    'joints': pratica('joints', 'Le articolazioni', 'The joints',
                      'Every joint of the human body on a 3D skeleton: 413 counted in an adult, checked against Terminologia Anatomica, with type, axes, movements, range with source and nursing notes. Two ways to classify them and where books disagree, a mechanical model beside the real joint for each type, movements about their axis on the bones, inside a synovial joint, varus, valgus and osteoarthritis.',
                      extra=['apps/skeleton/skeleton.glb', 'apps/skeleton/rig.json']),
    'muscles': pratica('muscles', 'I muscoli', 'The muscles',
                       'Flexors and extensors, adductors and abductors, one by one in action on a 3D skeleton: 118 cards covering every muscle that moves neck, trunk and limbs, checked against Terminologia Anatomica. Each muscle lights up, shortens and moves the bone while its antagonist lengthens; origin, insertion, nerve and roots, how to feel it, how to test it. Opposite pairs, concentric, eccentric and isometric work, two-joint muscles, Trendelenburg gait; injection sites, nerve injuries, contractures, stroke, sarcopenia and the MRC scale.',
                       extra=['apps/skeleton/skeleton.glb', 'apps/skeleton/rig.json', 'apps/joints/scene.js', 'apps/joints/bones.js', 'apps/joints/points.js']),
    'peripheral-nerves': pratica('peripheral-nerves', 'I nervi, uno per uno', 'The nerves, one by one',
                                 '57 nerves on a 3D body: the twelve cranial nerves, the cervical, brachial, lumbar and sacral plexuses and every nerve of arm and leg. The signal runs down, the muscles light up and the bones move; the skin it senses is coloured; cut it and see wrist drop, claw hand, foot drop. How a nerve is made, conduction speed, injury grades and regrowth; injections and blood sampling, positions, casts and compartment syndrome, neuropathy, nerve blocks, cauda equina.',
                                 extra=['apps/skeleton/skeleton.glb', 'apps/skeleton/rig.json', 'apps/joints/scene.js', 'apps/joints/bones.js', 'apps/joints/points.js', 'apps/landmarks/skin.glb']
                                 + ['apps/muscles/' + f for f in ('acts.js', 'cards1.js', 'cards2.js', 'cards3.js', 'muscle.js', 'muscles.json', 'muscles.bin.gz')]),
    'circulation': pratica('circulation', 'Il sistema circolatorio', 'The circulatory system',
                           '131 cards on the major arteries and veins of the body in 3D, with blood flowing the true way: systemic and pulmonary circulation, coronaries, circle of Willis, portal system, superficial and deep veins of the limbs. Calibre, flow and pressure for each vessel, measured values kept apart from model estimates, and what it means on the ward. Follow a drop from the heart to any vessel and back through the lungs; stand up, run, lose two litres of blood and watch pressures and flows change while the sums still add up.',
                           extra=['apps/body/' + f for f in ('cardio.glb', 'scheletro.glb', 'visceri.glb')]),
    'pulses': pratica('pulses', 'I polsi', 'Pulses',
                      'Take every palpable pulse on a 3D body and learn what it means: sixteen sites plus the apex, where to put your fingers, how hard to press, typical errors and cautions, a palpation trainer with a count against the clock, rhythm, pulse deficit, wave shapes, pulsus paradoxus with the cuff, 35 clinical pictures with what to check and report, eight myths tested against the evidence, and 14 invented people to examine.',
                      extra=['apps/landmarks/skin.glb', 'apps/landmarks/deep.glb', 'apps/landmarks/points.js', 'apps/landmarks/scene.js']),
    'dialysis': pratica('dialysis', 'Dialisi e fistola', 'Dialysis and fistula',
                        'When kidneys are not enough: stages, symptoms and four paths to choose together. Watch waste and water cross an animated filter, follow the circuit and its alarms, check and protect a fistula, stop a life-threatening bleed step by step, and go through the twelve phases of a haemodialysis session with four people. Peritoneal exchanges and cloudy fluid, the person on dialysis admitted to any ward (potassium, fluids, medicines, veins), daily life, transplant and stopping dialysis. Session simulator, listening practice, cases and quiz.',
                        extra=['apps/dialysis/scenes.js']),
    'isolation': pratica('isolation', 'Isolamento e infezioni resistenti', 'Isolation and resistant infections',
                    'Break the chain of infection, choose standard, contact, droplet, airborne or protective precautions before the diagnosis, put on and take off gown, respirator, goggles and gloves with the contamination made visible, and meet MRSA, VRE, CPE, Candida auris, C. difficile, norovirus, tuberculosis, measles, chickenpox, scabies. Swabs, rooms and pressure, cleaning, visits, when precautions end, outbreaks, needlestick, loneliness, home.',
                    extra=['apps/oral-care/scenes.js', 'apps/alzheimer-parkinson/figures.js']),
    'heart-lung': pratica('heart-lung', 'Scompenso cardiaco e BPCO', 'Heart failure and COPD',
                              'Why the lung gets wet or traps air, weight and oedema day by day, inhaler and nebuliser technique, target oxygen saturation, and life from the ward to home: discharge, teach-back, traffic-light plan, salt, exercise, home oxygen, mood, carers and palliative care.',
                              extra=['apps/oral-care/scenes.js', 'apps/alzheimer-parkinson/figures.js']),
    'anaphylaxis': pratica('anaphylaxis', 'Anafilassi e crisi convulsiva', 'Anaphylaxis and seizures',
                               'Two emergencies against the clock: recognise them and act in the right order.'),
    'central-line': pratica('central-line', 'PICC, port e catetere centrale', 'PICC, port and central line',
                                'Dressing, flushing, occlusion, infection and air embolism in central venous access.'),
    'machines': pratica('machines', "Le macchine dell'ospedale", 'Hospital machines',
        'Twenty hospital machines explained for nurses: X-ray, CT (CAT scan), mammography, fluoroscopy, angiography, DXA bone density, ultrasound, MRI, gamma camera and SPECT/CT, PET/CT, and the hot lab behind nuclear medicine (shielded isolator, synthesis module, shielded cell, dose calibrator, centrifuge, freezer, fume hood with radio-TLC, radio-HPLC), the gamma probe and the exercise bike. For each: a real photograph, a 3D model with named parts to open, a step-by-step animation of how it works, when to use it, preparation, safety and the nursing role. With a slow explanation of CT and of scintigraphy, a side-by-side comparison, which-machine exercises, clinical cases and a quiz. English and Italian.',
        extra=['apps/procedures/js/vendor/three.min.js'], dirs=['img']),
    'radiation': pratica('radiation', 'Radioterapia e radioprotezione', 'Radiotherapy and radiation protection',
                           'Time, distance and shielding, care after a radiopharmaceutical, crossing beams, brachytherapy, skin and mouth care, emergencies.'),
    'chest-drain': pratica('chest-drain', 'Drenaggio toracico', 'Chest drain',
                               'Read the chambers, recognise an air leak, and know what to do if the drain disconnects or comes out.'),
    'stoma': pratica('stoma', 'Stomie: la cura pratica', 'Stoma care in practice',
                         'Change the pouch, recognise sore skin and complications, teach the person to manage alone.'),
    'palliative': pratica('palliative', 'Cure palliative', 'Palliative care',
                              'Symptoms, comfort, the last days of life and talking with the person and the family.'),
    'mental-health': pratica('mental-health', 'Salute mentale: ascolto e sicurezza', 'Mental health: listening and safety',
                                 'De-escalation, listening, asking about suicidal thoughts safely and building a safe environment.'),
    'child': pratica('child', 'Il bambino e il neonato', 'Children and newborns',
                         'Vital signs by age, weight-based doses, dehydration, warning signs and talking with parents.'),
    'triage': pratica('triage', 'Triage: chi passa prima', 'Triage: who goes first',
                          'A full waiting room: assign priorities, reassess, and explain the wait.'),
    'trach': pratica('trach', 'Tracheostomia e aspirazione', 'Tracheostomy and suctioning',
                     'Follow the air through a tracheostomy tube, suction with time and oxygen saturation running, and act in order when the tube is blocked.',
                     extra=['apps/nasogastric/js/core.js', 'apps/nasogastric/js/anat.js']),
})

# Animazioni di Fisiologia (lezione del 19/11): originale italiano → /<app>/it.html, versione inglese → /<app>/
ANIM = {
    'pacemaker': dict(file='20261119Fisiologia_Animazione_chi_accende_il_cuore_nodo_seno_atriale_e_pacemaker.html',
                      title='Who sparks the heart? – pacemaker cells of the sinoatrial node',
                      desc='Animated, narrated lesson on the pacemaker potential: funny (HCN), T- and L-type calcium and potassium channels as cartoon characters, a live membrane-potential graph, sympathetic and vagal control, ivabradine. 8 chapters and a game. English and Italian.'),
    'ventricular-ap': dict(file='20261119Fisiologia_Animazione_il_cuore_che_spinge_potenziale_d_azione_ventricolare.html',
                           title='The heart that pushes – the ventricular action potential',
                           desc='Animated, narrated lesson on the action potential of ventricular muscle cells, phase by phase: fast sodium channels, transient outward current, L-type calcium plateau, potassium rectifiers, refractory period, QT prolongation. 9 chapters and a game. English and Italian.'),
    'calcium': dict(file='20261119Fisiologia_Animazione_calcio_chiama_calcio_accoppiamento_eccitazione_contrazione.html',
                    title='Calcium calls calcium – excitation–contraction coupling in the heart',
                    desc='Animated story of cardiac excitation–contraction coupling in eight steps: gap junctions, T tubules, L-type channels, calcium-induced calcium release, troponin, cross-bridges, calcium removal, relaxation, plus calcium channel blockers, digoxin and adrenaline. Ordering game and quiz. English and Italian.'),
    'ecg': dict(file='20261119Fisiologia_Animazione_ECG_per_tutti_il_cuore_ha_la_corrente.html',
                title='ECG for everyone – learn to read an ECG',
                desc='A cartoon heart and its ECG, in sync: one beat in slow motion, the grid, a 4-question method to read a rhythm, and the best-known abnormalities from bradycardia to ventricular fibrillation. Narrated, with a 10-question detective game. English and Italian.'),
    'ecg-advanced': dict(file='20261119Fisiologia_Animazione_ECG_per_tutti_versione_avanzata.html',
                         title='ECG for everyone, advanced – the heart runs on electricity',
                         desc='The longer ECG course: conduction system, leads and electrodes, the paper grid, P wave, PR, QRS, ST and T, QT, a 5-step reading method and a gallery of abnormal rhythms, with a rhythm lab and a detective game. English and Italian.'),
}

GUIDA = os.path.join(APPS_DIR, 'guide')
# impronta dei file del percorso: cambia l'indirizzo quando cambiano, così il browser non usa copie vecchie
VERS = hashlib.md5(b''.join(open(os.path.join(d, f), 'rb').read() for d, _, fs in sorted(os.walk(GUIDA)) for f in sorted(fs) if f.endswith('.js') and 'tests' not in d)).hexdigest()[:8]

LANG_BTN = ('<a href="{href}" lang="{lang}" style="position:fixed;right:12px;bottom:12px;z-index:9999;'
            'font:700 14px/1 system-ui,sans-serif;padding:9px 13px;border-radius:999px;background:#1d2a33;color:#fff;'
            'text-decoration:none;box-shadow:0 3px 10px #0005" title="{title}">{label}</a>')


# laboratori: pagine di esercizio dentro un modulo già esistente (/lung/oxygen/), sorgenti in apps/<modulo>/<lab>/ (lab.js, app.js),
# scheletro unico apps/guide/lab.html; kit.js e kit.css sono quelli pubblicati con labs, quindi va costruito anche labs
LABS = {
    'kidney/balance': ('Bilancio idrico delle 24 ore', '24-hour fluid balance',
                       'Keep a fluid balance chart for a whole day: decide what counts, weigh the pads, work out what the pump really gave, add it up and decide when to call.'),
    'pressure/wounds': ('Ferite chirurgiche, drenaggi e ulcere', 'Surgical wounds, drains and leg ulcers',
                        'Keep a suction drain working, tell venous from arterial and neuropathic ulcers, work out the ankle-brachial index and change a dressing without contaminating the field.'),
    'cns/glasgow': ('Glasgow, pupille e forza', 'Glasgow, pupils and movement',
                    'Examine a person with reduced consciousness: watch, speak, apply pressure, shine a light, then score eyes, voice and movement yourself.'),
    'lung/oxygen': ('Quale ossigeno?', 'Which oxygen device?',
                    'Nasal cannulae, simple mask, Venturi and reservoir mask: change flow and breathing rate, see how much oxygen really arrives, and choose the right device for the target saturation.'),
}


def costruisci_lab(k):
    padre, lab = k.split('/')
    it, en, desc = LABS[k]
    d = os.path.join(DIST, padre, lab)
    shutil.copytree(os.path.join(APPS_DIR, padre, lab), d, dirs_exist_ok=True, ignore=shutil.ignore_patterns('tests'))
    s = open(os.path.join(GUIDA, 'lab.html'), encoding='utf8').read()
    for a, b in (('{TITLE}', en), ('{KEY}', lab), ('{PARENT}', padre), ('{EXTRA}', ''), ('{NAMES}', json.dumps([it, en], ensure_ascii=False))):
        s = s.replace(a, b)
    i = s.find('</title>') + len('</title>')
    s = s[:i] + meta(k, dict(title=en, desc=desc + ' English and Italian.', img=APPS[padre]['img'])) + s[i:]
    j = s.rfind('</body>')
    s = s[:j] + ''.join(f'<script src="../../guide/{f}"></script>\n' for f in ('names.js', 'adapters.js', 'guide.js')) + s[j:]
    s = re.sub(r'(\.\./\.\./guide/\w+\.js)', rf'\1?v={VERS}', s)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf8').write(s)
    print(f'{k}: dist/{k}/index.html')


def coppie(nome):
    """Legge un file di traduzioni: blocchi "@@ / originale / == / traduzione" (le righe con # iniziale prima del primo @@ sono commenti)."""
    t = open(os.path.join(TR, nome), encoding='utf8').read()
    out = []
    for blocco in t.split('\n@@\n')[1:]:
        if blocco.endswith('\n'):
            blocco = blocco[:-1]
        old, sep, new = blocco.partition('\n==\n')
        if not sep:
            sys.exit(f'{nome}: blocco senza "==": {blocco[:60]}')
        out.append((old, new))
    return out


def traduci(key, s):
    # prima i testi più lunghi: una coppia corta (es. un'etichetta) non deve rovinare una frase che la contiene
    for old, new in sorted(coppie(key + '.en.txt'), key=lambda c: -len(c[0])):
        if old not in s:
            sys.exit(f'{key}: testo da tradurre non trovato: «{old[:80]}»')
        s = s.replace(old, new)
    for old, new in sorted(coppie('comune.en.txt'), key=lambda c: -len(c[0])):
        s = s.replace(old, new)
    return s


def guida(key, s):
    """Percorso guidato (apps/guide/): dati del modulo + motore, in fondo alla pagina."""
    dati = os.path.join(APPS_DIR, 'guide', 'data', key + '.js')
    if not os.path.exists(dati):
        sys.exit(f'{key}: manca apps/guide/data/{key}.js')
    lez = ('lecture.js', f'lecture/{key}.js') if os.path.exists(os.path.join(GUIDA, 'lecture', key + '.js')) else ()  # lezione completa
    tag = '\n'.join(f'<script src="../guide/{f}?v={VERS}"></script>' for f in ('names.js', f'data/{key}.js', 'adapters.js', *lez, 'guide.js'))
    for f in ('voice.js', 'care.js', 'joint-ui.js', 'joint.js'):  # voce comune, in <head>, e pezzi comuni dei moduli di pratica
        s = s.replace(f'src="../guide/{f}"', f'src="../guide/{f}?v={VERS}"')
    j = s.rfind('</body>')
    return s[:j] + tag + '\n' + s[j:] if j >= 0 else s + '\n' + tag + '\n'


def build_anim(key):
    a = ANIM[key]
    it = open(os.path.join(TR, key + '.it.html'), encoding='utf8').read()
    en = traduci(key, it)
    d = os.path.join(DIST, key)
    os.makedirs(d, exist_ok=True)
    for s, nome, meta_a, btn in (
            (en, 'index.html', a, LANG_BTN.format(href='it', lang='it', title='Versione italiana', label='🇮🇹 Italiano')),
            (it, 'it.html', None, LANG_BTN.format(href='./', lang='en', title='English version', label='🇬🇧 English'))):
        i = s.find('</title>') + len('</title>')
        if meta_a:
            s = s[:i] + meta(key, dict(meta_a, img=key + '.jpg')) + s[i:]
        else:
            s = s[:i] + f'\n<link rel="canonical" href="{URL}/{key}/it">\n' + s[i:]
        if meta_a:  # /<app>/?lang=it → versione italiana
            s = s[:i] + "\n<script>if(new URLSearchParams(location.search).get('lang')==='it')location.replace('it.html')</script>" + s[i:]
        j = s.rfind('</body>')
        s = guida(key, s[:j] + btn + '\n' + s[j:])
        open(os.path.join(d, nome), 'w', encoding='utf8').write(s)
    print(f'{key}: {len(en.encode()) // 1024} KB → dist/{key}/index.html (+ it.html)')


def meta(key, a):
    u = f'{URL}/{key}/'
    return (f'\n<meta name="description" content="{a["desc"]}">'
            f'\n<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16 32x32 48x48 256x256">'
            f'\n<meta property="og:type" content="website"><meta property="og:site_name" content="Open Nursing 3D">'
            f'\n<meta property="og:title" content="{a["title"]}">'
            f'\n<meta property="og:description" content="{a["desc"]}">'
            f'\n<meta property="og:url" content="{u}"><meta property="og:image" content="{URL}/img/{a["img"]}">'
            f'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
            f'\n<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="{u}">\n')


def lingua(a):
    """Lingua della pagina decisa subito, in testa: ?lang=it|en, altrimenti quella salvata dall'app. Senza, il percorso guidato
    resterebbe in inglese (dist/ ha <html lang="en">) finché l'app non parte, e le app 3D aspettano three.js dalla rete.
    Se l'app non legge già ?lang (lang_ls), la scrive anche dove l'app la cerca."""
    js = "const l=new URLSearchParams(location.search).get('lang'),ok=l==='it'||l==='en';let s=l;"
    if 'lang_ls' in a:
        chiave = re.match(r"\('([^']+)'", a['lang_ls'])[1]
        js += (f"try{{if(ok)localStorage.setItem{a['lang_ls']};"
               f"else s=(/^\"?(it|en)\"?$/.exec(localStorage.getItem('{chiave}'))||[])[1]}}catch(e){{}}")
    return f"\n<script>(()=>{{{js}if(s==='it'||s==='en')document.documentElement.lang=s}})()</script>"


def build(key):
    a = APPS[key]
    src = os.path.join(APPS_DIR, key)
    out = os.path.join(DIST, key, 'index.html')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if 'build' in a or 'single' in a:
        with tempfile.TemporaryDirectory() as tmp:
            pagina = os.path.join(tmp, 'index.html')
            cmd = [os.path.join(src, a['build']), src, pagina] if 'build' in a else [os.path.join(src, a['single']), pagina]
            subprocess.run([sys.executable, *cmd], check=True, stdout=subprocess.DEVNULL)
            s = open(pagina, encoding='utf8').read()
    else:
        if a.get('copia'):
            for f in os.listdir(src):
                if f != 'index.html' and os.path.isfile(os.path.join(src, f)):
                    shutil.copyfile(os.path.join(src, f), os.path.join(DIST, key, f))
        for d in a.get('dirs', []):  # sottocartelle da pubblicare così come sono (es. le foto dell'istologia)
            shutil.copytree(os.path.join(src, d), os.path.join(DIST, key, d), dirs_exist_ok=True)
        for f in a.get('extra', []):  # file presi da un'altra app (es. lo scheletro 3D), non duplicati nel repo
            shutil.copyfile(os.path.join(ROOT, f), os.path.join(DIST, key, os.path.basename(f)))
        s = open(os.path.join(src, 'index.html'), encoding='utf8').read()
    for old, new in a['subs']:
        n = s.count(old)
        if n != 1:
            sys.exit(f'{key}: «{old}» trovato {n} volte invece di 1: la pagina è cambiata, adatta build.py')
        s = s.replace(old, new)
    i = s.find('</title>')
    if i < 0:
        sys.exit(f'{key}: manca <title>')
    i += len('</title>')
    s = guida(key, s[:i] + meta(key, a) + lingua(a) + s[i:])
    open(out, 'w', encoding='utf8').write(s)
    print(f'{key}: {len(s.encode()) // 1024} KB → dist/{key}/index.html')
    for k in LABS:
        if k.startswith(key + '/'):
            costruisci_lab(k)


def sito():
    """Home, immagini, favicon e intestazioni da site/."""
    os.makedirs(DIST, exist_ok=True)
    shutil.copytree(os.path.join(ROOT, 'site'), DIST, dirs_exist_ok=True)
    shutil.copytree(GUIDA, os.path.join(DIST, 'guide'), dirs_exist_ok=True, ignore=shutil.ignore_patterns('tests', '*.md', 'lab.html'))


def indice():
    """Ricerca in tutti i moduli: dist/search-it.json e search-en.json, con i testi di tutte le app (tools/indice.js)."""
    fuori = {'tests', 'model', 'tools', 'vendor', 'node_modules', 'esempi', 'img'}

    def testi(d, salta=()):
        return [os.path.join(p, f) for p, ds, fs in os.walk(d) if not ds.sort() and not ds.__setitem__(slice(None), [x for x in ds if x not in fuori and os.path.join(p, x) not in salta])
                for f in sorted(fs) if f.endswith(('.js', '.html', '.json')) and not re.match(r'(model\.|three\.min|credits)', f)]
    moduli = []
    for k in list(APPS) + list(ANIM):
        labs = [os.path.join(APPS_DIR, *x.split('/')) for x in LABS if x.startswith(k + '/')]
        f = [os.path.join(DIST, k, 'index.html'), os.path.join(DIST, k, 'it.html')] if k in ANIM else testi(os.path.join(APPS_DIR, k), labs)
        f += [x for x in (os.path.join(GUIDA, d, k + '.js') for d in ('data', 'lecture')) if os.path.exists(x)]
        moduli.append(dict(k=k, files=f))
    for k, (it, en, _) in LABS.items():
        moduli.append(dict(k=k, n=[it, en], files=testi(os.path.join(APPS_DIR, *k.split('/')))))
    with tempfile.TemporaryDirectory() as tmp:
        lista = os.path.join(tmp, 'moduli.json')
        json.dump(moduli, open(lista, 'w', encoding='utf8'))
        subprocess.run(['node', os.path.join(ROOT, 'tools', 'indice.js'), lista, DIST], check=True)


def sitemap():
    """dist/sitemap.xml e robots.txt: le pagine in dist/ il cui canonical è il loro indirizzo (fuori i rimandi come histology-class)."""
    pagine = []
    for p, _, fs in os.walk(DIST):
        for f in fs:
            if not f.endswith('.html'):
                continue
            u = os.path.relpath(os.path.join(p, f), DIST).replace(os.sep, '/')[:-len('.html')]
            u = f'{URL}/' + (u[:-len('index')] if u == 'index' or u.endswith('/index') else u)
            m = re.search(r'<link rel="canonical" href="([^"]+)"', open(os.path.join(p, f), encoding='utf8').read())
            if m and m[1] == u:
                pagine.append(u)
    if f'{URL}/' not in pagine:
        sys.exit('sitemap: manca la home, controlla il canonical di site/index.html')
    with open(os.path.join(DIST, 'sitemap.xml'), 'w', encoding='utf8') as o:
        o.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + ''.join(f'<url><loc>{u}</loc></url>\n' for u in sorted(pagine)) + '</urlset>\n')
    with open(os.path.join(DIST, 'robots.txt'), 'w', encoding='utf8') as o:
        o.write(f'User-agent: *\nAllow: /\n\nSitemap: {URL}/sitemap.xml\n')
    print(f'sitemap.xml: {len(pagine)} pagine')


if len(sys.argv) == 1:
    shutil.rmtree(DIST, ignore_errors=True)
sito()
for k in (sys.argv[1:] or [k for k in APPS if os.path.isdir(os.path.join(ROOT, 'apps', k)) or APPS[k].get('img') != k + '.jpg'] + list(ANIM)):
    if k not in APPS and k not in ANIM:
        sys.exit(f'app sconosciuta: {k} (app: {", ".join(list(APPS) + list(ANIM))})')
    build_anim(k) if k in ANIM else build(k)
indice()
sitemap()
