---
name: moodle-create-game
description: "Design a serious game with a teacher and publish it in Moodle as a SCORM activity with the local_mcpcourse MCP server. Use when asked for a game, a branching story or a management simulation."
license: GPL-3.0-or-later
---

# Create a game for Moodle

This skill turns a teacher's idea into a game that a Moodle course plays and grades, through the MCP server of the plugin
local_mcpcourse. The server builds the SCORM package and checks it; this skill says what to ask, which way to take, what
the checks do not see and how to verify. The plan that the server returns for the scenario below is authoritative when
these pages differ from it.

## Scenario

- [Create a SCORM module or a game](references/scorm_build.md) (`scorm_build`, risk low): the steps, guards and minimal
  calls, as `scenario_get_plan {"slug": "scorm_build"}` returns them.

## How to work

1. **Ask first, in one message**: [what to ask the teacher](references/ask-the-teacher.md), each point with a value you
   propose (audience, objective, length, grade or not, endings, tone). Do not build or call a write tool before the
   answers; the course and the section are required.
2. **Choose the way**: a branching story or a management game goes through the engine of the server (a JSON game,
   `scorm_game_schema_get` then `scorm_game_build`); any other genre (memory, crossword, sorting, timed quiz, hangman...)
   is a package you write (`scorm_package_build`). With a browser (Claude Code, Claude Desktop), preview and iterate.
3. **Start from an example**: open [the examples by sector](references/examples.md) and read only the closest one. Call
   `scorm_game_schema_get` for the values (settings, outfits, protective equipment, objects, expressions) and the limits:
   never invent a value, never publish an example as it is. For the schema itself, ask one section at a time
   (`include_schema: "illustration"`, `"scene"`, `"question"`...): the whole schema is long. A figure that no model nor
   illustration shows (a circuit, a cell, a body set by its joints) is drawn with `drawing_check`, then copied as it is
   into the `dessin` of a scene ([build and check](references/build-and-check.md)).
4. **Reread** with [the lessons](references/lessons.md): palette, scientific accuracy (the answer never in the statement),
   phone, grade and completion, drawings. Then **check before staging**: `scorm_game_build` with `check_only: true`, until it is accepted **with no warning**. Read
   `checks`: every ending reached, the score of each ending, the share of games that pass. A warning on the grade (a bad
   ending that passes, a pass mark out of reach) is fixed before `activity_create`, never published. Then
   [what the checks do not see](references/build-and-check.md).
5. **Publish**: `scorm_game_build` without `check_only` (a long game goes as a JSON file staged with `staged_file_add`,
   passed as `game_uploadid` instead of `game`), then `activity_create` module `scorm` with `params.uploadid`, the
   display settings and the completion on the pass mark that its `next_step` gives (the game shows alone, full width, and
   is complete when passed). Give each write a `request_id` of this conversation, with a suffix of its own (date and time,
   or a few random letters): an id already used, even in another conversation, is refused.
6. **Verify**: play one good and one bad ending (yourself in a browser, or ask the teacher, on a phone too), read the attempt
   with `scorm_attempt_get`, give the teacher the `render_check` sentence of the answer, and finish with `session_check`.
7. **Fix later**, in any conversation: `scorm_package_get` returns the JSON of the game; change it, check it, build it, then
   `scorm_package_replace` (same activity, settings and attempts kept). `undo` puts the package before back.

A SCORM game with no score is created without a grade; a completion restriction that no learner can meet is refused:
[the lessons](references/lessons.md) say how to ask and set it. Fix every warning of the server; never ignore one.

## Model

A game holds a logic over many scenes. Write it with a large model: in tests, large models delivered clean stories and
management games at the first draft, a medium model needed one remark for a management game, and a small one (Haiku class)
never reached a clean game, even after remarks: endings that ignore the choices, a score that the quiz alone decides, and a
report that announced a fix it had not made. Report only what the answers of the tools show.
