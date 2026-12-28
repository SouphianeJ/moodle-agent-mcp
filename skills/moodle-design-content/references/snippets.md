# Snippets checked in Moodle

Each block below was written by the tools of the plugin as an editing teacher, then opened as a student on Moodle 4.1 and 5.3
(theme Boost) at 320, 390, 768 and 1280 px: nothing removed, nothing wider than the text, no word cut, no accessibility fault; then a second time in a text area of the
course page. Copy the
block, change the words, keep the classes and the styles. The captures are in the study of the bench
(`docs/etudes/z292c-2026-12/`, one line per snippet, same names).

**Everywhere** means that the block also survives in the cleaned surfaces (forum posts, glossary entries, wiki pages);
**teacher surfaces** means that it does not: there, use the block that the note names.

Headings: the blocks start at `h2`, right for a page or the description of an activity. A lesson page starts at `h3`; a text area
or a section summary at `h4` on Moodle 4.1 and `h3` on 5.x (SKILL.md gives the table).

## Structure of a text

### headings

Everywhere. The class `h4` keeps the real level for screen readers and gives a size that suits a text; a bare `h2` is as big
as the title of the page.

```html
<h2 class="h4">Before the session</h2>
<p>Read pages 12 to 18 and note two questions.</p>
<h3 class="h5">What to look for</h3>
<ul><li>the definition of a buffer solution</li><li>the example of blood</li></ul>
<h2 class="h4">During the session</h2>
<p>We compare the questions in groups of three.</p>
```

### opening

Everywhere. One sentence that says what the learner will be able to do, then the practical line.

```html
<p class="lead">In this chapter you learn to read a pH curve and to find its equivalence point.</p>
<p class="small border-bottom pb-2"><strong>Time</strong> 40 min &nbsp;·&nbsp; <strong>Work</strong> alone, then in pairs &nbsp;·&nbsp; <strong>Graded</strong> no</p>
```

### definitions

Everywhere. Term beside its definition on a wide screen, above it on a phone.

```html
<dl class="row mx-0">
<dt class="col-sm-3 px-0">Acid</dt><dd class="col-sm-9 px-0">Gives a proton (H<sup>+</sup>) to another species.</dd>
<dt class="col-sm-3 px-0">Amphoteric species</dt><dd class="col-sm-9 px-0">Acts as an acid or as a base, depending on its partner.</dd>
</dl>
```

### quote

Everywhere. The source is a paragraph: the `footer` of Bootstrap is removed in a forum and too pale in dark mode.

```html
<blockquote style="border-left: .3rem solid #6a737b; padding-left: 1rem; margin: 1rem 0;">
<p class="mb-1">Nothing in life is to be feared, it is only to be understood.</p>
<p class="small mb-0">Attributed to Marie Curie</p>
</blockquote>
```

### code

Teacher surfaces (elsewhere the block stays, without its keyboard access). Long lines scroll inside the frame.

```html
<pre class="border rounded p-3" tabindex="0"><code>for name in ["Ada", "Alan", "Grace"]:
    print("Hello", name)</code></pre>
```

## Boxes

### callout

Everywhere, light or dark. The default box: no background, so nothing to contrast with.

```html
<div class="mb-3" style="border-left: .3rem solid #0f6cbf; padding-left: 1rem;">
<p class="mb-1"><strong>Definition</strong></p>
<p class="mb-0">A catalyst speeds up a reaction without being consumed by it.</p>
</div>
```

### method-box

Everywhere. A frame of the theme, for a procedure or an example.

```html
<div class="border rounded p-3 mb-3">
<p class="mb-2"><strong>Method</strong></p>
<ol class="mb-0"><li>Write the half-equations.</li><li>Balance the electrons.</li><li>Add them up.</li></ol>
</div>
```

### warning

Everywhere. Keep it for what the learner must not miss: one per page. The first word says what the colour says.

```html
<div class="alert alert-warning"><strong>Safety.</strong> Goggles are compulsory during the whole session.</div>
```

### colour-block

Everywhere. Background **and** text colour fixed together: readable whatever the theme.

```html
<div class="p-3 mb-3" style="background-color: #dcebf7; color: #1d2125;"><strong>Aim of the week.</strong>
Write an introduction of ten lines with a clear question.</div>
```

Four pale backgrounds that read well with `#1d2125`: `#dcebf7` (blue), `#e3f1e4` (green), `#fbeed5` (sand), `#f3e3ec` (rose).

## Diagrams in blocks

They grow with their text, wrap on a phone, can be translated and read aloud; a picture of a diagram does none of that.

### steps-blocks

Everywhere. Four across, then two, then one. Number the steps: the order must survive when the blocks stack.

```html
<div class="row mx-0 mb-3">
<div class="col-12 col-sm-6 col-lg-3 p-1"><div class="h-100 p-3" style="background-color: #dcebf7; color: #1d2125;"><strong>1. Observe</strong><br>List the facts, with no explanation yet.</div></div>
<div class="col-12 col-sm-6 col-lg-3 p-1"><div class="h-100 p-3" style="background-color: #e3f1e4; color: #1d2125;"><strong>2. Question</strong><br>Turn one surprise into a question that an experiment can answer.</div></div>
<div class="col-12 col-sm-6 col-lg-3 p-1"><div class="h-100 p-3" style="background-color: #fbeed5; color: #1d2125;"><strong>3. Test</strong><br>Change one factor at a time.</div></div>
<div class="col-12 col-sm-6 col-lg-3 p-1"><div class="h-100 p-3" style="background-color: #f3e3ec; color: #1d2125;"><strong>4. Conclude</strong><br>Answer the question.</div></div>
</div>
```

### vertical-flow

Everywhere. The same picture at every width; the best choice for a chain of causes.

```html
<div class="text-center mb-3" style="max-width: 28rem; margin: 0 auto;">
<div class="border rounded p-2">The client sends a request</div><div>↓</div>
<div class="border rounded p-2">The server checks the rights of the account</div><div>↓</div>
<div class="border rounded p-2">The database returns the rows</div>
</div>
```

### tree

Everywhere. A classification, as nested lists.

```html
<ul class="list-unstyled"><li><strong>Living things</strong>
<ul class="list-unstyled" style="border-left: 2px solid #6a737b; margin-left: .5rem; padding-left: 1rem;">
<li>Prokaryotes<ul class="list-unstyled" style="border-left: 2px solid #6a737b; margin-left: .5rem; padding-left: 1rem;"><li>Bacteria</li><li>Archaea</li></ul></li>
<li>Eukaryotes<ul class="list-unstyled" style="border-left: 2px solid #6a737b; margin-left: .5rem; padding-left: 1rem;"><li>Plants</li><li>Fungi</li><li>Animals</li></ul></li>
</ul></li></ul>
```

### matrix

Everywhere. Two criteria crossed; the cells stay short so that it holds on a phone.

```html
<table class="table table-bordered table-sm" style="overflow-wrap: break-word; word-break: normal;"><caption style="font-size: 1rem; line-height: 1.5;">Which task first?</caption>
<thead><tr><td></td><th scope="col">Urgent</th><th scope="col">Not urgent</th></tr></thead>
<tbody><tr><th scope="row">Important</th><td>Do it now</td><td>Plan it in the week</td></tr>
<tr><th scope="row">Not important</th><td>Share it</td><td>Leave it</td></tr></tbody></table>
```

### pyramid

Everywhere. Levels, from the narrow top to the wide base.

```html
<div class="text-center mb-3">
<div class="mx-auto p-2 mb-1" style="max-width: 40%; background-color: #f3e3ec; color: #1d2125;">Create</div>
<div class="mx-auto p-2 mb-1" style="max-width: 60%; background-color: #fbeed5; color: #1d2125;">Analyse, evaluate</div>
<div class="mx-auto p-2 mb-1" style="max-width: 80%; background-color: #e3f1e4; color: #1d2125;">Apply</div>
<div class="mx-auto p-2 mb-1" style="background-color: #dcebf7; color: #1d2125;">Remember, understand</div>
</div>
```

### bars

Everywhere. A small chart without a picture: the value is written, the bar only helps the eye.

```html
<table class="table table-sm" style="overflow-wrap: break-word; word-break: normal;"><caption style="font-size: 1rem; line-height: 1.5;">How the time of the project was spent</caption>
<thead><tr><th scope="col">Task</th><th scope="col">Share</th><td style="width: 50%;"></td></tr></thead><tbody>
<tr><th scope="row">Reading</th><td>62%</td><td><div style="width: 62%; height: 1rem; background-color: #3a7ca5;"></div></td></tr>
<tr><th scope="row">Writing</th><td>28%</td><td><div style="width: 28%; height: 1rem; background-color: #3a7ca5;"></div></td></tr>
<tr><th scope="row">Review</th><td>10%</td><td><div style="width: 10%; height: 1rem; background-color: #3a7ca5;"></div></td></tr></tbody></table>
```

## Timelines and steps

### timeline

Everywhere. Vertical: the safe one, whatever the number of dates.

```html
<ol class="list-unstyled" style="border-left: .2rem solid #6a737b; padding-left: 1rem;">
<li class="mb-3"><strong>1789</strong><br>The Estates General meet at Versailles.</li>
<li class="mb-3"><strong>1791</strong><br>First written constitution.</li>
<li><strong>1792</strong><br>The Republic is proclaimed.</li></ol>
```

### timeline-wide

Everywhere. Horizontal from 768 px, stacked below; three or four dates, no more.

```html
<ol class="list-unstyled row mx-0">
<li class="col-12 col-md-4 px-0 mb-3"><div style="border-top: .2rem solid #6a737b; padding: .5rem 1rem 0 0;"><strong>Week 1</strong><br>Choose a topic</div></li>
<li class="col-12 col-md-4 px-0 mb-3"><div style="border-top: .2rem solid #6a737b; padding: .5rem 1rem 0 0;"><strong>Week 3</strong><br>Hand in the outline</div></li>
<li class="col-12 col-md-4 px-0 mb-3"><div style="border-top: .2rem solid #6a737b; padding: .5rem 1rem 0 0;"><strong>Week 6</strong><br>Present the poster</div></li></ol>
```

### numbered-steps

Everywhere. The instructions of an assignment, one action per step.

```html
<ol>
<li class="mb-2"><strong>Download the template.</strong> It has the three expected headings.</li>
<li class="mb-2"><strong>Write your analysis.</strong> 600 to 800 words.</li>
<li class="mb-2"><strong>Hand in one PDF.</strong> Before Friday, 18:00.</li></ol>
```

## Tables

### table

Everywhere. The class `table` gives the lines and the padding. Keep both styles: the one of the table stops a text area from
cutting words in the middle on a phone (a forum drops it, harmlessly), the one of the caption stops the theme from making it bigger
than a heading. For terms and their definitions, take `definitions` instead: it holds better on a phone. With words of more than ten
letters in a column, put the table in the frame of `table-wide`: it may be wider than a small phone.

```html
<table class="table" style="overflow-wrap: break-word; word-break: normal;"><caption style="font-size: 1rem; line-height: 1.5;">Marking scheme</caption>
<thead><tr><th scope="col">Criterion</th><th scope="col">Points</th></tr></thead>
<tbody><tr><th scope="row">Question and plan</th><td>6</td></tr><tr><th scope="row">Use of the sources</th><td>8</td></tr>
<tr><th scope="row">Language</th><td>6</td></tr></tbody></table>
```

### table-wide

Teacher surfaces (elsewhere the table still scrolls, without its keyboard access). Four columns or more: the table scrolls in
its own frame and the text around it stays still.

```html
<div class="table-responsive" tabindex="0" role="region" aria-label="Planning of the lab sessions">
<table class="table table-sm" style="overflow-wrap: break-word; word-break: normal;"><caption style="font-size: 1rem; line-height: 1.5;">Planning of the lab sessions</caption>
<thead><tr><th scope="col">Group</th><th scope="col">Session 1</th><th scope="col">Session 2</th><th scope="col">Session 3</th><th scope="col">Session 4</th></tr></thead>
<tbody><tr><th scope="row">A</th><td>Spectrophotometry</td><td>Chromatography</td><td>Electrophoresis</td><td>Crystallisation</td></tr>
<tr><th scope="row">B</th><td>Chromatography</td><td>Electrophoresis</td><td>Crystallisation</td><td>Spectrophotometry</td></tr></tbody></table>
</div>
```

## Columns, images, links

### two-columns

Everywhere. Side by side from 768 px. `mx-0` on the row and `px-0` on the columns: without them the row is wider than the text
and the whole page gets a scroll bar.

```html
<div class="row mx-0">
<div class="col-12 col-md-6 px-0 pr-md-3 pe-md-3"><p class="mb-1"><strong>For</strong></p><ul><li>Lower running costs</li><li>Less noise</li></ul></div>
<div class="col-12 col-md-6 px-0"><p class="mb-1"><strong>Against</strong></p><ul><li>Higher price</li><li>Charging time</li></ul></div>
</div>
```

### image

Everywhere. `img-fluid` keeps the picture inside the text. Attach the file first (`activity_file_attach`) and
write the `filename` that the answer returns: a second file of the same name becomes `name-2.png`, and the first name shows a
broken picture. The words of the lesson stay outside the picture.

```html
<p><img class="img-fluid" src="@@PLUGINFILE@@/banc-large.png" width="1024" height="400" alt="Titration curve: the pH rises slowly, jumps at 20 mL, then levels off"></p>
<p class="small">Figure 1. Titration of an acid by a strong base.</p>
```

### image-beside

Everywhere. The text goes under the picture on a phone.

```html
<div class="row mx-0">
<div class="col-12 col-md-4 px-0 mb-2"><img class="img-fluid" src="@@PLUGINFILE@@/banc-carre.png" width="240" height="240" alt="A flask half full of a blue liquid"></div>
<div class="col-12 col-md-8 px-0 pl-md-3 ps-md-3"><p>Copper sulphate is a salt. Its solution is blue; keep the bottle closed and wear gloves.</p></div>
</div>
```

### video-frame

Teacher surfaces (elsewhere, a plain link to the video). The frame keeps its ratio at every width.

```html
<iframe src="https://www.example.org/embed/lesson" style="width: 100%; aspect-ratio: 16 / 9; border: 0;" title="Video: reading a titration curve (4 min)" allowfullscreen></iframe>
```

### button-link

Everywhere. One per page, for the next action; the other links stay links.

```html
<p><a class="btn btn-primary" href="https://www.example.org/">Open the simulation</a></p>
```

### icon

Everywhere on display. The `&nbsp;` matters: the TinyMCE editor of 4.1 removes an empty `<i>` at the next save. An icon never replaces a word.

```html
<p><i class="fa fa-book" aria-hidden="true">&nbsp;</i> Read chapter 3</p>
<p><i class="fa fa-pencil" aria-hidden="true">&nbsp;</i> Answer the three questions</p>
```

### label

Everywhere. Both colours fixed: the class names of the coloured badges changed between 4.1 and 5.x.

```html
<p><span class="badge" style="background-color: #1d4f7c; color: #ffffff;">20 min</span> <span class="badge" style="background-color: #5c5c5c; color: #ffffff;">Individual</span> Exercise 2</p>
```

## Open and close

### show-answer

Teacher surfaces; on 5.x also in the cleaned ones, but on 4.1 a forum shows the answer in the open. Works with the keyboard, in
both versions and in the mobile app, without any script.

```html
<p>What is the pH of a 0.01 mol/L solution of hydrochloric acid?</p>
<details class="border rounded p-3 mb-3"><summary><strong>Show the answer</strong></summary>
<p class="mt-2 mb-0">pH = −log(0.01) = 2</p></details>
```

### tabs

Teacher surfaces only. Two versions of the same thing (Windows or macOS), never a text to read in full. Both sets of attributes
are needed: `data-toggle` for 4.1, `data-bs-toggle` for 5.x. Every `id` must be unique on the course page.

```html
<ul class="nav nav-tabs" role="tablist">
<li class="nav-item" role="presentation"><a class="nav-link active" id="setup-tab1" href="#setup-pane1" data-toggle="tab" data-bs-toggle="tab" role="tab" aria-controls="setup-pane1" aria-selected="true">Windows</a></li>
<li class="nav-item" role="presentation"><a class="nav-link" id="setup-tab2" href="#setup-pane2" data-toggle="tab" data-bs-toggle="tab" role="tab" aria-controls="setup-pane2" aria-selected="false">macOS</a></li></ul>
<div class="tab-content border border-top-0 p-3 mb-3">
<div class="tab-pane show active" id="setup-pane1" role="tabpanel" aria-labelledby="setup-tab1">Double-click on the installer.</div>
<div class="tab-pane" id="setup-pane2" role="tabpanel" aria-labelledby="setup-tab2">Drag the icon into Applications.</div></div>
```

## Less usual

### hint-ladder

Teacher surfaces. The learner opens only the help they need, from the lightest to the full solution.

```html
<p>A car brakes from 50 km/h to 0 in 25 m. What is its deceleration?</p>
<details class="border p-3"><summary>Hint 1: the quantities</summary><p class="mt-2 mb-0">Convert the speed into m/s first.</p></details>
<details class="border border-top-0 p-3"><summary>Hint 2: the relation</summary><p class="mt-2 mb-0">v² = 2 × a × d</p></details>
<details class="border border-top-0 p-3 mb-3"><summary>Full solution</summary><p class="mt-2 mb-0">v = 13.9 m/s, so a = 13.9² / 50 = 3.9 m/s²</p></details>
```

### worked-example

Everywhere. Each line of the working faces its reason.

```html
<ol class="list-unstyled">
<li class="row mx-0 border-top py-2"><div class="col-12 col-md-5 px-0"><strong>2x + 6 = 14</strong></div><div class="col-12 col-md-7 px-0">The equation of the problem.</div></li>
<li class="row mx-0 border-top py-2"><div class="col-12 col-md-5 px-0"><strong>2x = 8</strong></div><div class="col-12 col-md-7 px-0">We take 6 away from both sides.</div></li>
<li class="row mx-0 border-top border-bottom py-2"><div class="col-12 col-md-5 px-0"><strong>x = 4</strong></div><div class="col-12 col-md-7 px-0">We divide both sides by 2.</div></li></ol>
```

### misconception

Everywhere. The false idea in front of the right one.

```html
<table class="table" style="overflow-wrap: break-word; word-break: normal;"><caption style="font-size: 1rem; line-height: 1.5;">Two ideas to correct</caption>
<thead><tr><th scope="col">We often read</th><th scope="col">In fact</th></tr></thead><tbody>
<tr><td>Summer comes when the Earth is closer to the Sun.</td><td>Summer comes when our hemisphere leans towards the Sun.</td></tr>
<tr><td>A heavy object falls faster.</td><td>Without air, every object falls at the same rate.</td></tr></tbody></table>
```

### key-figures

Everywhere. Three figures at most, each with its meaning.

```html
<div class="d-flex flex-wrap mb-3">
<div class="pr-4 pe-4 mb-2"><span class="h2 d-block mb-0">71%</span> of the surface is water</div>
<div class="pr-4 pe-4 mb-2"><span class="h2 d-block mb-0">2.5%</span> of this water is fresh</div>
<div class="mb-2"><span class="h2 d-block mb-0">1%</span> of it is easy to reach</div></div>
```

### levels

Everywhere. Three ways in, chosen by the learner; also a rubric in cards when its table would be too wide.

```html
<div class="row mx-0 mb-3">
<div class="col-12 col-md-4 p-1"><div class="border rounded p-3 h-100"><strong>Start</strong><br>Exercises 1 to 3, with the worked example open.</div></div>
<div class="col-12 col-md-4 p-1"><div class="border rounded p-3 h-100"><strong>Practise</strong><br>Exercises 4 to 6, without help.</div></div>
<div class="col-12 col-md-4 p-1"><div class="border rounded p-3 h-100"><strong>Go further</strong><br>Problem 7, in pairs.</div></div></div>
```

### dialogue

Everywhere. A language lesson or an interview; the names say who speaks, the indent only helps.

```html
<div class="mb-3" style="max-width: 40rem;">
<div class="border rounded p-2 mb-2 mr-5 me-5"><strong>Receptionist</strong><br>Good evening, do you have a reservation?</div>
<div class="border rounded p-2 mb-2 ml-5 ms-5"><strong>Guest</strong><br>Yes, for two nights, under the name of Martin.</div></div>
```

### word-list

Teacher surfaces (elsewhere, one column). A long list of short words, in as many columns as the width allows.

```html
<ul style="columns: 10rem 3;"><li>titration</li><li>burette</li><li>equivalence</li><li>indicator</li><li>dilution</li><li>molarity</li><li>buffer</li><li>dissociation</li></ul>
```

## A whole text

### assignment-brief

Everywhere. The order that a learner needs: what, how, until when, how it is graded.

```html
<p class="lead">You write a two-page case study on a company of your choice.</p>
<div class="mb-3" style="border-left: .3rem solid #0f6cbf; padding-left: 1rem;"><p class="mb-0"><strong>To hand in:</strong> one PDF, two pages, with your sources.</p></div>
<h2 class="h4">What to do</h2>
<ol><li class="mb-2"><strong>Choose the company</strong> and check that its accounts are public.</li>
<li class="mb-2"><strong>Describe its market</strong> in half a page.</li>
<li class="mb-2"><strong>Compare two years</strong> with three indicators.</li></ol>
<h2 class="h4">How it is graded</h2>
<table class="table" style="overflow-wrap: break-word; word-break: normal;"><thead><tr><th scope="col">Criterion</th><th scope="col">Points</th></tr></thead>
<tbody><tr><th scope="row">Analysis of the figures</th><td>10</td></tr><tr><th scope="row">Use of the sources</th><td>6</td></tr><tr><th scope="row">Clear writing</th><td>4</td></tr></tbody></table>
```
