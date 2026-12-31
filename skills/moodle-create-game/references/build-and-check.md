# Build a clean game, check it, correct it

Every point below is a defect seen in real games built by agents, or what avoided it.

## 1. A game of the engine: what the builder accepts but a teacher sees

- **Values**: take them from `values` of `scorm_game_schema_get`, which says what each one shows. `casque` is the headset
  of a call centre; the hard hat is `casque_chantier`. `bilan` is an office meeting room: an ending keeps the setting of
  its place (kitchen, building site, gym, campsite...). `plein_air` is neutral outdoors; `camping` shows tents and a lake.
- **Real branches**: at least 2 choices whose options lead to different scenes (`suite`), 1 in an escape game, an
  investigation or a risk spotting, whose scenes follow one another; gauges that only pick the ending
  make a linear story. 3 endings at least, each reachable (`checks.endings_reached`).
- **Consistent texts**: the scene after an option tells what that option did ("I wait" must not lead to "the child is
  taken care of"). An ending titled as a success is reached only with a passing score; pick the endings on `score` when
  the grade decides them (`si: {var: "score", op: ">=", val: 70}`).
- **Scoring**: put the formula in `meta.score` when the grade is not the quiz alone, e.g.
  `borne(0.6 * securite + 0.4 * quiz, 0, 100)`. `quiz` counts the questions met on the path played: questions in two
  exclusive branches need no correction factor (`quiz * 11 / 6` was published), and every path to an ending needs one. Check in `checks.scores` (or `checks.simulation`) that the best path
  reaches the pass mark, that the bad ending does not reach it with a perfect quiz, and that the good one does not pass with
  every question wrong.
- **Competencies**: `competence` on a scene with points holds the idnumber of one competency linked to the course
  (`course_competencies_list`); the build refuses one that the course does not have. Two scenes at least for a competency:
  one alone proves little. `checks.competencies` lists the scenes and the points of each.
- **Effects at the scale asked**: if the teacher asked for +40, an option gives +40. Name each gauge for what it measures;
  give it a short label `court` (12 characters) for the top bar of a phone; two gauges and a long title fill three lines.
- **Measures and sport**: show what the learner reads with an instrument of `values`, never in the text or the
  alternative text alone: `{"objet": "ph_metre", "valeur": "{{ph}}"}`, a `burette` or a `densimetre` with its reading, an
  `afficheur` with a `libelle` (a speed, a power), a container with the `couleur` of its liquid; the player draws the value
  and lists it under the image. A law to read goes on a curve in the scene (`courbe`, points given, `marque` on a
  variable) rather than in a sentence: a pH-metric titration pH = f(V) with its equivalence, a drag that grows with the
  square of the speed, a heart rate over an effort. Use the equipment of the sport (`velo`, `sautoir`, `haie`,
  `blocs_depart`, `javelot`, `poids`, `plongeoir`...) in its setting; a microscope measure with `microscope`, `lame` and an
  `oculaire` whose `valeur` is the number of graduations read. Set `zoom: true` on the instrument that the question asks
  to read: the player draws it large beside the scene.
- **A number question**: the text gives the data, never the result: "8 graduations of 5 µm" and the question asks the
  diameter, not "8 × 5 µm = 40 µm". The builder warns when the answer is written in the scene or the one before it.
- **`{{variable}}`** writes the value with its unit: never write the unit after it (`{{tresorerie}} k€` reads
  "16,5 k€ k€"). The name between the braces is the plain id of the variable: an accent or a capital is shown as typed.
- **Feedback**: a `retour` on every option of a question, or on none; a `retour` on each option of a choice that says why.
  A hint (`indice`) helps without giving the answer and costs less than the points (`cout_indice`).
- **Texts**: one *tu* or *vous* from start to end; short sentences; reread for spelling and grammar (agreements, elisions:
  "que imposer", "s'asseoit" were published); the engine places the French non-breaking spaces, do not type them. At most
  10 paragraphs a scene; boxes `encadre` (retenir, attention, info) for the key points; lines "- " for a list.
- **Forces and levers** (physics, biomechanics, ergonomics): show them on a `diagramme` instead of describing them in
  text: pick the model closest to the situation (`values` lists each one with its points), anchor each force on its point
  (the weight on `centre_gravite`, pointing `bas`; a ground reaction on the foot, `vers` the centre of gravity when it
  passes through it), make the lengths say which force is larger, and write the values of the lever arms and the angles in
  `cotes`. At a contact, draw both forces of the support: the normal reaction AND the friction along the surface (the
  braking of a wheel, the push of a foot); a body that moves fast in the air also feels the drag, against its speed. In a question, label the arrows A, B, C and ask which one is which force. See `examples/sport-biomechanics.json`.
- **A figure of the lesson** (a circuit, a cell, a body in profile or from the front set by its joints, a lens, a
  cycle, a game plan): when no model of `diagramme` and no illustration of `values` shows it, draw it in the drawing
  language: `drawing_schema_get`, then `drawing_check` until the drawing is valid with no warning (`preview: true` when
  you can see images; read `notes`, which say what each legend and each arrow points at). Copy the checked drawing as it
  is into the scene: `"dessin": {"titre": "...", "alt": "...", "figure": {points, elements}}`, `alt` written in the
  language of the game for screen readers. `scorm_game_build` checks it again and gives each error at its path in the
  game (`scenes[2] (circuit).dessin.figure.elements[3].a`).
- **People**: fictional first names; no real person, school, company or brand.
- **Warnings are defects**: fix each one and build again (a unit written twice, a best score under 100, a score that depends on
  no choice, a game where no ending fails, an ending that passes with every question wrong, a flag read but never set, an ending in a meeting room after a stadium, a strategy that
  wins by putting everything on one item, an indicator that never moves).

## 2. A management game: balance

- Each item of a `repartition` has a **useful cap**, said in its `aide`: past it, money or time no longer helps. Then an even
  share beats putting everything on one item, and the best play is a real trade-off.
- Every indicator shown moves with the choices; none reaches its maximum at the first round.
- Give each round its own scenes: a scene used by two rounds makes a loop, and the builder can only estimate the resume.
  Draw chance with `tirage` between scenes of the same round.
- Calibrate: the best play scores near 100, a careless one fails. Read `checks.simulation` (scores of 3000 simulated games:
  min, median, max, share that passes): when most random games pass, the game teaches nothing.
- Write the effect of each round in a statement scene (`releve`, `indicateurs`) and the curve at the end (`graphique`).

## 3. A package you write (any other genre)

Do it at the first draft: `imsmanifest.xml` at the root and every file it names, no network resource; the SCORM API found
in a parent window; status and score with `score.min` and `score.max`, **set only at the end of the game**; the status from
the ending when the ending must count; `cmi.suspend_data` written at each step and read at start, `cmi.core.exit` =
"suspend" when the learner leaves before the end and "" at the end; `LMSCommit` at each important step, `LMSFinish` on
`pagehide` too; `cmi.core.session_time` sent; a `viewport` meta, no fixed width over 360 px (the Moodle frame of a 390 px
phone is about 367 px wide), targets of 44 px, body text of
14 px at least, keyboard play, visible focus, named buttons, alternative texts; no end block visible before the end. Correct
every entry of the `checks` of `scorm_package_build`.

## 4. Verify: the CLEAN grid

Play at least one good and one bad ending, ideally in Moodle as a learner, on a desktop and on a 390 px phone:

- nothing overflows or overlaps (desktop 1280 px, the Moodle frame of about 836 px, phone 390 px);
- leave in the middle and come back: the game resumes exactly where it was;
- the ending, the status and the score in the gradebook are right; the bad ending fails if the teacher asked so;
- no console error, no serious accessibility violation, targets of 44 px;
- texts in the right language, without mistakes, in the tone chosen;
- the activity shows alone and full width (display settings of the `next_step` of the builder).

Then read the attempt with `scorm_attempt_get`. Without a browser, ask the teacher to do it and give the `render_check`
sentence.

## 5. Correct a game that exists

In any conversation: `scorm_package_get` (for a game of the engine, the whole JSON); change it; `scorm_game_build` with
`check_only: true`, then without; `scorm_package_replace` on the same activity (its id, settings and attempts stay; a site
may ask for a consent ticket when learners already played). Check that the correction keeps the best ending reachable (a
correction once made it impossible). `undo` puts the package before back.
