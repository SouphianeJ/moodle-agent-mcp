---
name: moodle-review-exam
description: "Write the review of a Moodle quiz for its teacher from the local_mcpcourse MCP server: read the statistics and flags of quiz_results_insight_get, never write. Use for exam results."
license: GPL-3.0-or-later
---

# Review an exam for its teacher

This skill turns the figures of a finished quiz into a short review that a teacher can act on. The MCP server of the plugin
local_mcpcourse gathers the figures (it computes nothing itself: the statistics are those of the Moodle Statistics page) and
names the thresholds they cross; this skill says how to read them, what they cannot tell, and how to write the review. The
plan that the server returns for the scenario below is authoritative when these pages differ from it.

## Scenario

- [Quiz results analysis](references/quiz_results_analysis.md) (`quiz_results_analysis`, risk low): the steps, guards and
  minimal calls, as `scenario_get_plan {"slug": "quiz_results_analysis"}` returns them.
- [Fix a key and regrade a quiz](references/quiz_key_fix_regrade.md) (`quiz_key_fix_regrade`, risk high): the next step when the
  review finds a wrong key and the teacher asks to fix it; it writes, so it is played on its own, after the review.

## How to work

1. **Find the quiz**: `capabilities_guide_get` once, then `scenario_get_plan {"slug": "quiz_results_analysis"}`; `course_get`
   and `activity_list` give the `cmid` of the quiz when the teacher names it.
2. **One call for the figures**: `quiz_results_insight_get {"cmid": ...}`. Keep the default thresholds unless the teacher
   asks for others; `groupid` narrows the review to one group, `whichattempts` follows the grading method of the quiz.
3. **Read** with [reading the indicators](references/reading-the-indicators.md): what each figure and each flag means, its
   usual thresholds and its limits, the precautions on small numbers. A flag is a signal to check, never a proof.
4. **Go further only on demand** or to check a hypothesis on one question: `quiz_response_analysis_get` (the answers of one
   question, `questionid`), `question_get` (its text and its key), `quiz_statistics_get` (the questions that
   `truncated` left out). Never review one student unless the teacher asks.
5. **Write** with [writing the review](references/writing-the-review.md): overview, three questions at most to look at first,
   notions to teach again, limits of the data, possible next steps as proposals. Then finish with `session_check`.

## Rules

- Read only: never call a write tool from this skill; a next step is a proposal to the teacher, done only if they ask, in its
  own scenario: fix a key and regrade in `quiz_key_fix_regrade`, one more attempt for a student in `second_chance_grant`.
- The review goes to the teacher alone. No student is named, counted by name or identified; the tool returns none.
- Quote the figures as the tool returns them (rounded for reading, never recomputed); say where each comes from when asked.
- Hypotheses in the conditional, limits said plainly (attempts waiting for a manual grade, small numbers, random slots).
- On an exam drawn at random, speak question by question: the cic and the figures of a random slot mix different questions.
