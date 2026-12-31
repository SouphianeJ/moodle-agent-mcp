# What to ask the teacher, and which way to take

A request for a game almost always leaves out part of this. Ask everything in **one message**, each point with the value
you propose, so that the teacher only corrects what does not suit. Do not build before the answers.

## The questions

| Point | Why it matters | Value to propose |
| --- | --- | --- |
| **Audience and level** (pupils, apprentices, adults in training; what they already know) | vocabulary, length of the texts | from the course |
| **Objective**, in one sentence | every scene serves it; the points to remember come from it | from the request |
| **Genre**: branching story, management game (budget, rounds, indicators), memory game (pairs to find), steps to put in order, timeline, timed quiz, text with gaps or mistakes, role play (a conversation), or another (crossword, hangman...) | it decides the way, below | story |
| **Length**: 10, 20, 30 minutes | number of scenes (about one per minute) or of rounds | 10 minutes |
| **Endings**: how many, what makes a good and a bad one | 3 endings at least, 2 real branches at least (1 in an escape game, an investigation or a risk spotting) | good, middle, bad |
| **Scoring**: what makes the grade (the quiz alone, the decisions alone, or a mix such as 60 % decisions and 40 % quiz) and the **pass mark** | `meta.score`, `meta.seuil_reussite` | 60 % decisions + 40 % quiz, pass at 70 |
| **Competition?** a ranking of the learners (each sees their own rank and points, and their group's), of the groups, after some mini-games | `meta.competition`, `competition` of a scene | none |
| **Grade or practice?** and any completion or restriction downstream | a game with no score is created without a grade; `maxgrade`, completion | graded, passing at 70 |
| **Does the bad ending fail the module?** | forgotten by every client in tests: without it, a bad ending with a perfect quiz passes | yes |
| **Competencies?** the one of the course that each scene with points measures | `competence` of a scene (an idnumber of `course_competencies_list`); the results by competency are then read, and evidence written if the teacher wants | propose one per scored scene when the course has competencies; none otherwise |
| **Quiz**: how many questions, which types (one answer, several, true or false, order, matching, text, number), in the game or apart, counted or not | `question` scenes | 2 questions in the game, counted |
| **Tone**: *tu* or *vous*, kept from start to end; register; language | the texts; `meta.langue`: the buttons of the player are in English with `en`, else in French | *vous* |
| **Place and sector** (care room, building site, kitchen, shop, classroom, gym, workshop, laboratory, office, outdoors...) | the settings, outfits, protective equipment and objects drawn | from the request |
| **Characters**: fictional first names and roles | never a real name, a real school or a real brand | 2 or 3 invented names |
| **Where**: course and section | `courseid`, `section` | ask |

The course must be open to the assistant: if `course_find` or the build answers that it is closed, give the teacher the
direct link of the answer (`open_url`) to open it, then go on.

## Which way

- **The engine** (`scorm_game_schema_get`, write the JSON, `scorm_game_build`) for a **branching story** or a
  **management game**. The engine draws the settings and the characters, saves and resumes the game, holds on a phone,
  is accessible and reports the score to Moodle; the builder refuses an inconsistent game and warns about a weak one. It is
  the way by default, and the only one that is clean without a browser.
- **A package you write** (`scorm_package_build`) for any other genre. Without a browser its first draft is rough (no
  resume, overflow on a phone, small targets): correct every entry of its `checks`, then have the game looked at on a phone.
- **A browser** (Claude Code, Claude Desktop) makes the difference for a written package and helps a management game:
  preview, play a game, look at the phone width, iterate. Without one, say so to the teacher with the `render_check`
  sentence of the answer.

## Before you write

Repeat in two lines what you will build (genre, length, endings, scoring and pass mark, the bad ending fails or not, the
place), then build. A change of mind costs one call; a game built on a guess costs a round of corrections.
