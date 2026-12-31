# Lessons from the games built by agents

Short rules, each one a defect seen in a real game. Read the section you need; `build-and-check.md` holds the details.

## The palette: use what the engine offers

- **Pedagogy**: the options of a question and of a choice are shuffled by default (`melanger: false` keeps an order, e.g. a
  scale or steps in time; never an option "all of the above"); give a `retour` to every option (why it is right
  or wrong); the report at the end
  reviews the missed questions with their explanation; `meta.a_retenir` (3 to 5 points), boxes `encadre`, lists "- ".
- **Visual**: pick the setting of each scene from `values` (a trade, a sport, a night, snow, fog), a screen for a message or
  a sheet, a worker outfit and its protective equipment; objects are never worn by a character.
- **Mechanics**: a number question (data given, never the result), a gauge alert, an inventory, a hint that costs points,
  a clue hunt in a setting (`enquete`, `support: decor`): the learner spots the risks, a decoy touched counts as a mistake.
- Mix the three: a story with a clue hunt, a measure read on an instrument and a closing quiz beats ten choices in a row.
  Take only what serves the objective; a short game (10 minutes) needs 2 or 3 of them, not all.

## Scientific accuracy: reread it as a specialist

- The **answer is never in the statement**: not in the scene text, not in the scene before, not in the alternative text of
  an image or the label of an instrument. The builder warns about some cases; reread the others.
- Reread each force, quantity and unit: in a bend, the ground reaction passes through the centre of gravity (the body leans
  into the turn); a contact has a normal reaction AND a friction; water on a concentrated acid is dangerous, a dilution
  at 1 mol/L is not; calibration buffers surround the expected pH (pH 4 and 7 for a pH near 5, not for pH 1).
- Orders of magnitude and units are checked by calculation, not by feeling; a number question gives a tolerance.

## Readable on a phone

Short sentences, at most 10 paragraphs a scene, a short label `court` on each gauge (12 characters), few gauges and short titles, no table wider than 360 px, texts that break, targets of 44 px. The Moodle frame of a phone is about
367 px wide: ask the teacher to play one ending on a phone, or do it with a browser.

## Completion and grade (new)

- A SCORM module that sends no score (a page to read, a game with no question and no `meta.score`) is created **without a
  grade**; to grade it, give the game a score (a question or `meta.score`) and set `maxgrade` 1 to 100.
- A restriction on a SCORM activity uses its completion. `complete_pass` needs a completion by grade and a passing grade;
  otherwise the server refuses it with the reason and the way out: read it, fix the settings, never drop the restriction.
- A condition on an activity without completion is refused too: turn the completion on first (`activity_update`).
- Ask the teacher whether the game counts for a grade, for a completion, or only for practice: the answer sets `maxgrade`,
  the completion and every restriction downstream.

## Drawings and badges

A figure of the lesson that no model shows goes through `drawing_schema_get` (sections `style` and `badges`) and
`drawing_check`, until it is valid with no warning; copy it as it is into the `dessin` of the scene with an `alt` text.
Style it with `degrade`, `ombre`, `motif`; a finished badge is one line (`badge` with `modele`, `texte`, `symbole`,
`palette`). Texts on a colour are checked for contrast: read the warning that names the colour it gave.

## What the server tells you

- Every warning of `scorm_game_build` is a defect: fix it and build again, never publish with one. A refusal gives its reason
  and the way out: follow it.
- Report only what the answers show, never a fix that was not made. Give the `render_check` sentence to the teacher.
- Each write takes its own `request_id` (conversation, plus a date, time or a few random letters): a reused id is refused.

## By sector: where to start

- **Sport and sciences**: `sport-biomechanics.json` (forces on a `diagramme`, a curve, a number question with unit) and
  `laboratory-story.json` (a pH meter and a burette that show the value read, safety); a management game of training load in
  `sport-management.json`.
- **Services and offices** (retail, school, health, catering): `retail-management.json` (budget over rounds, a curve at the
  end), `school-story.json` and `health-story.json` (a decision under pressure, feedback on each option, tone kept).
- **Trades and logistics**: `construction-story.json`, `workshop-story.json`, `warehouse-spotting.json` (risks to find in the
  setting).
Read only the closest one, in [the examples](examples.md); never publish it as it is.
