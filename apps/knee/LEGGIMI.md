# Ginocchio 3D

Un solo file: `index.html`. Funziona con un doppio clic oppure caricato su qualsiasi hosting statico (Cloudflare, dietro Access). Nessun server; internet serve solo per i caratteri tipografici.

## Lingua
Pulsante **IT / EN** in alto, anche a lezione in corso. La scelta resta salvata nel browser. `index.html#en` apre direttamente in inglese, `#it` in italiano. Da console: `ginocchio.lingua('en')`.

## Comandi a parole
In inglese: `bend to 90`, `tear the anterior cruciate`, `isolate the menisci`, `lesson on the menisci`, `view from behind`, `heal`, `quiz`. In italiano:
`piega a 90`, `estendi`, `anima`, `ferma`, `vista da dietro`, `rompi il crociato anteriore`, `rompi il menisco mediale`, `frattura schatzker 6`, `lussazione della rotula`, `guarisci`, `lachman`, `isola i menischi`, `nascondi la rotula`, `ossa trasparenti`, `lezione sui menischi`, `quiz`, `ripristina`. Il pulsante Parla compare nei browser con riconoscimento vocale.

## Script dalla console (F12)
```js
ginocchio.elenco()                    // lezioni, lesioni, test, strutture, viste
ginocchio.lezione('lca')
ginocchio.lesione('sch2')
ginocchio.test('lachman')
ginocchio.esegui('reset;iso CROC,femore,tibia;trasp .2;cam notch;onda 0 100 5000')
```
Azioni di `esegui`, separate da `;` : `reset`, `tutto`, `iso a,b`, `fuoco a,b`, `mostra x`, `nascondi x`, `trasp 0-1`, `fantasma`, `solido`, `flex gradi ms`, `rotaz gradi ms`, `valgo gradi ms` (negativo = varo), `ap mm ms` (cassetto), `onda da a ms`, `ferma`, `catena tibia|femore`, `cam vista`, `lesione id`, `guarisci`, `test id`, `scomp 0-1.6 ms`, `usura 1-4 ms`.

## Limiti
- Solo ginocchio destro.
- Ossa, vasi e nervi sono di Z-Anatomy; i menischi ne seguono il profilo. Cartilagini e legamenti sono ricostruiti sulle inserzioni.
- Cinematica: calcolata dal contatto tra le superfici, con la rotazione della tibia imposta secondo la letteratura. La tensione è stimata dalla distanza fra le inserzioni.
- Le ampiezze dei test clinici sono valori didattici.

## Licenza del modello
Z-Anatomy (https://www.z-anatomy.com), CC BY-SA 4.0; derivato da BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan. Modifiche: selezione, ritaglio, suddivisione e levigatura delle mesh, ricostruzione di cartilagini, menischi e legamenti. Le geometrie derivate restano CC BY-SA 4.0: se le ridistribuisci conserva questa attribuzione. three.js: licenza MIT.

---

# Knee 3D (English)

One file, `index.html`: double-click it or upload it to any static host. Switch language with **IT / EN** at the top, or open `index.html#en`. Spoken lessons use the browser's English voices (best in Edge).

Commands: `bend to 90`, `extend`, `animate`, `stop`, `tear the posterior cruciate`, `schatzker 6 fracture`, `dislocate the patella`, `heal`, `isolate the menisci`, `transparent bones`, `lesson on the cruciates`, `quiz`, `show everything`.

Right knee only. Bones, vessels and nerves from Z-Anatomy (CC BY-SA 4.0), derived from BodyParts3D, © DBCLS (CC BY-SA 2.1 JP), modified; cartilage and ligaments are reconstructed. Study material: it does not replace clinical guidelines.
