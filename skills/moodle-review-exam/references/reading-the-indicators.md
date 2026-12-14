# Reading the indicators

`quiz_results_insight_get` returns values and flags, never a verdict. This page says what each value means, which thresholds
are usual and why they are only conventions, and what the data cannot tell. Read it before writing the review.

## The summary

- `attempts_counted`: the attempts the statistics count (by `whichattempts`: the grading method of the quiz by default). The
  core leaves out the attempts still in progress (`attempts_in_progress`) and the finished attempts whose grade is not complete
  (`attempts_awaiting_grading`: a manual grade is missing). Say both when they are not zero: the figures describe the attempts
  counted, not the whole class.
- `enrolled_without_attempt`: enrolled people who could attempt the quiz and have none.
- `average`, `median`, `standard_deviation` and `standard_error` are out of `grade_max` (the grade of the quiz); `marks` gives
  the same in sum of marks. Prefer the median to describe a typical result; the spread says whether the class is homogeneous.
- `grade_bands`: ten bands of the final grades (one per person, by the grading method), the chart of the Grades report.
  `grade_pass` and `people_at_or_above_pass` only when the gradebook has a pass grade.
- `cic` (coefficient of internal consistency, percent): how much the questions measure the same thing. Around 75 % or more is
  wanted for a certifying exam, 64 to 75 % is acceptable for a classroom test, under 64 % the total score is fragile. It grows
  with the number of questions and falls when the quiz mixes unrelated topics on purpose: a low value is not a fault in
  itself. `error_ratio` says the same the other way (under 50 % is usual).
- `durations`: median, 10th and 90th percentiles of the time spent on the attempts handed in, and `past_deadline`, the attempts
  that went past their time limit or closing date. There is no time per question.
- `cached_at`: when the core cached the statistics read (null when this call computed them). Statistics older than the last
  attempts can be refreshed by opening the Statistics page or calling again later.
- `slots`, `random_slots` and `random_share`: how many slots the quiz has, how many are random, and their share. The core
  computes `cic`, `error_ratio` and the figures of a random slot over the slots: a random slot mixes the questions drawn in
  it, so the more random slots, the less these figures describe the questions themselves. `summary.flags` names it (below).

## The questions

`questions` is a table: `columns` names the values of each row of `rows`. `kind` is `question` (a fixed question), `random`
(a random slot, all the questions drawn there together; `questions_drawn` says how many different ones) or `drawn` (one
question drawn at random, with its own figures over all its attempts). A drawn question has one row, after the first slot it
was drawn in; `slots` lists every slot it was drawn in (several when slots draw from the same pool). Talk about a drawn
question by its name, not by a slot number: the students did not meet it at the same place.

- `facility` (0 to 1): the mean share of the mark won. An extreme value is not a defect: a question that checks a basic skill
  may aim at 0.9, a question for the best students at 0.3. Compare it with `random_guess_score`, the score of a pure guess: a
  facility close to it means the answers look random.
- `discrimination_index` (percent, -100 to 100): the correlation between the question and the rest of the quiz. Above 30 % the
  question separates well those who master the content; 20 to 30 % is weak; under 20 % it separates little; below 0 the best
  students fail it more than the others and it must be looked at: a wrong key, an ambiguous statement, a question off the
  topic of the rest. Null when every student has the same mark on it (a facility of 0 or 1).
- `discriminative_efficiency` (percent): the discrimination compared with the best the question could reach given its
  facility; it is more readable than the index for very easy or very hard questions.
- `effective_weight` (percent) and `maxmark`: the real share of the question in the spread of the totals, against its planned
  weight. `negative_covariance` true means the question goes against the rest of the quiz (its effective weight is then
  null).
- `attempts`: how many times the question was answered. A question drawn at random is answered by fewer students than a fixed
  one: its figures are less reliable.

## The flags

Each flag names the criterion it applies; `thresholds_applied` gives the values used and the definition of each flag. X is
the threshold (as the call applied it), n a count. The list is closed:

- `facility_ge_X`: facility at least X (default 0.90). Fine for a basic skill; otherwise the question may be too visible in
  its statement or its answers.
- `facility_le_X`: facility at most X (default 0.20). Check the key and the statement before concluding that the notion is
  not acquired.
- `discrimination_lt_X`: discrimination index from 0 to under X (default 20).
- `discrimination_lt_0`: discrimination index below 0: look at this question first.
- `attempts_lt_X`: fewer than X attempts on the question (default 15): its discrimination is unreliable; under 5 attempts no
  figure of the question can be interpreted.
- `wrong_answer_share_lt_X`: a wrong answer chosen by less than X of the responses (default 0.05; 0 when nobody chose it): a
  distractor that nobody believes, perhaps implausible. It matters on hard questions, much less on easy ones.
- `wrong_answer_share_gt_X`: a wrong answer chosen by more than X of the responses (default 0.35): a frequent confusion, or a
  key to check.
- `wrong_answer_share_gt_right`: a wrong answer chosen more often than the right one: a widespread confusion, an ambiguous
  statement or a wrong key; read the question (`question_get`) before saying which.
- `right_answer_share_lt_X`: on a multiple-answer question, a right answer ticked by less than X of the attempts (default
  0.50): a part of the expected answer that most students miss; check that it is right and clearly stated.
- `needs_grading_n`: n responses to the question wait for a manual grade; the attempts that hold them are left out of every
  figure until graded. Say it before any figure of the quiz.
- `slot_mixes_questions`: on a random slot, more than one question was drawn in it. Its facility and discrimination are
  those of the slot over different questions: do not comment them; read the rows of its drawn questions instead.
- `versions_mixed`: a neutral mark, not a signal (it is not counted in the ranking). The question of a fixed slot was edited
  after the first attempts, so its attempts were made on several versions. The row keeps the figures of the slot over every
  version; `versions` gives each version with its `questionid` and its attempts, and `choices` lists the answers of each
  version apart, each with its own `responses_total`. The counts of one version are not the responses of the slot: add them
  up over the versions before speaking of empty responses, and compare the shares of a version with its own total only.
  Say that the question changed during the exam when a figure depends on it.

The share flags concern the choice questions: single-answer and multiple-answer multiple choice, true/false. `choices` lists
their answers (text cut at 120 characters, the answers nobody chose with 0) for the questions flagged by shares or
discrimination. `multiple` true marks a multiple-answer question: each answer is counted when it is ticked and its share is
over the attempts at the question (the frequency of the Statistics page), so the shares of its answers do not add up to 1.
On such a question a wrong answer rarely ticked (`wrong_answer_share_lt_X`) is the expected case, not a weak distractor.

Two flags concern the quiz as a whole, in `summary.flags`:

- `random_share_ge_X`: at least X of the slots are random (default 0.50). The cic, the error ratio and the figures of the
  random slots then mix different questions: give them as figures of the slots, not of the questions.
- `cic_out_of_range`: `cic` below 0 or above 100, or `error_ratio` above 100 %. The cic is then not a consistency that
  can be read: do not interpret it nor the error ratio (an exam drawn at random, or parts of the quiz that measure different
  things, can give it); say that the reliability of the total cannot be estimated this way, and review question by question.

## The ranking

`ranking.items` lists the flagged questions in the order `ranking.order_by` declares: most flags first, then the lowest
discrimination. The random slots flagged `slot_mixes_questions` are left out: their drawn questions are ranked instead. It is an order to read in, not a priority decided for the teacher: a `needs_grading_n` flag or the purpose of
a question can change what comes first.

## Precautions

- Under `min_attempts` (15 by default), do not comment the discrimination; under 5 attempts, comment no figure of the
  question.
- A random slot spreads its attempts over the questions drawn: compare the drawn questions with care, each on its own
  `attempts`, and never use the discrimination of a random slot that mixes questions.
- With `cic_out_of_range` or `random_share_ge_X`, do not describe the quiz as consistent or not: speak question by question.
- Essays not yet graded leave their attempts out: the figures may describe only part of the class, perhaps not a random part.
- `whichattempts` changes the figures: first attempts show the first understanding, the highest attempts the best reached.
- A flag is a signal, never a proof: it tells where to look, the question text and the teacher's intent tell what it means.
