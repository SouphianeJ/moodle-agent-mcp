# Writing the review

The review is for the teacher alone, in their language. It is short (a screen), factual, and every figure in it is one that
`quiz_results_insight_get` returned, rounded for reading (0.92 becomes 92 %, 12.4583 becomes 12.5), never recomputed.

## Structure

1. **Overview, three lines**: how many attempts the figures count (and, when not zero, how many are in progress or wait for a
   manual grade, and how many enrolled people have none), the median and how the grades spread (`grade_bands`, the pass
   grade when there is one), and the reliability of the quiz as a whole (`cic`), except when `summary.flags` holds
   `cic_out_of_range` or `random_share_ge_X`: then say that the consistency of the total cannot be read on this exam and
   give no figure for it.
2. **Three questions at most to look at first**, taken from `ranking` with judgement: each with its number (the slot), or
   its name for a question drawn at random, the figure that flags it and one cautious hypothesis. A negative discrimination or a wrong answer chosen more than the right
   one comes before an easy question.
3. **Notions to teach again**: what the questions with a low facility or a frequent wrong answer have in common, named by
   their content (`question_get` gives the text when the name is not enough).
4. **Limits of the data**: small numbers (`attempts_lt_X`), questions drawn at random, essays not graded, the attempts the
   figures count (`whichattempts`).
5. **Possible next steps, as proposals**: reread or fix a question, regrade after a key is fixed, grade the essays waiting,
   review a notion in class. Nothing is done from this review: the teacher decides, and each action has its own scenario.

## Tone

- Factual: say what the figures show, then what it could mean, in the conditional ("could come from", "would be worth").
- A flag is never a conclusion: "question 7 discriminates negatively (−12 %)", not "question 7 is bad".
- No student named, no group of students designated by a trait; speak of "the students", "a third of the class".
- Explain each term the first time, in plain words: the discrimination says whether the students who succeed elsewhere
  succeed here too; the internal consistency says whether the questions measure the same thing.
- No verdict words ("too hard", "trap", "bad question"); no advice the teacher did not ask for beyond the proposals of
  section 5.

## Example

From a fictitious answer: 38 attempts counted, median 12.5 out of 20, cic 81 %, question 7 `discrimination_lt_0` (−12 %),
question 11 `wrong_answer_share_gt_right` (answer B 46 %, right answer 31 %), questions 2 and 3 `facility_ge_0.90`, question
14 `needs_grading_26`.

> 38 élèves ont terminé, la médiane est de 12,5/20, et le test paraît cohérent (81 %). La question 7 mérite d'être relue en
> premier : les élèves qui réussissent le reste du test y échouent plus souvent que les autres (−12 %), ce qui peut venir d'une
> formulation ambiguë ou d'une clé à vérifier. À la question 11, la réponse B a été choisie par 46 % des élèves, contre 31 %
> pour la bonne réponse : la confusion semble fréquente, et la notion serait à reprendre. Les questions 2 et 3 sont réussies à
> plus de 90 %, ce qui convient si elles vérifient des acquis de base. La question 14 n'a pas encore de chiffres fiables :
> 26 copies attendent votre correction.

## Check before sending

- Every figure is in the answer of the tool, with the same value once rounded.
- No name, no identifier of a student, no free response of a student quoted.
- Every hypothesis is in the conditional; every limit of the data that applies is said.
- No write tool was called; `session_check` closes the work.
