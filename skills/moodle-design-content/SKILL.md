---
name: moodle-design-content
description: "Lay out the texts written in Moodle from the local_mcpcourse MCP server: pages, text areas, descriptions, books, lessons, questions. Use for any layout, box, table, diagram or timeline."
license: GPL-3.0-or-later
---

# Lay out a content in Moodle

This skill gives the HTML that really works in the texts of Moodle: what survives, what reads well on a phone, what an editor
breaks at the next save. Every block was measured on Moodle 4.1 and 5.3. The plan of the scenario being played (a page, a
lesson, an assignment) says which tools to call; this skill only says what to put in their HTML arguments.

## What does not work

Read this first: each line is a fault that looks right in the code.

- **A bare `row`** is wider than the text and gives the whole page a scroll bar: `<div class="row mx-0">`, and `px-0` or `p-1` on
  its columns.
- **A width or a height in pixels**, `position: absolute`, a table of four columns or more without its frame, a picture without
  `img-fluid`, a long address as text: cut or scrolling on a phone.
- **A table in a text area without `style="overflow-wrap: break-word; word-break: normal;"`**: on the course page, Moodle lets
  the columns shrink until the words are cut ("conden-satio-n").
- **`accordion`, `data-toggle` alone, `data-bs-toggle` alone**: each works in one version of Moodle only. Use
  `<details>`.
- **An empty icon** (`<i class="fa fa-book"></i>`): an editor of Moodle 4.1 removes it at the next save. Put `&nbsp;` inside.
- **`<style>`, `<script>`, `onclick`**: never. They may survive in a page, but the editor deletes `<style>`, and a site that
  cleans its contents removes them all.
- **A background without its text colour, or the reverse**: unreadable in dark mode. Fix both, or neither.
- **`bg-primary text-white`**: the colour of the site may be a light one, and the text disappears.
- **Words inside a picture**: not read aloud, not searchable, tiny on a phone. Draw with blocks instead.
- **In a forum post, a glossary entry or a wiki page**, Moodle also removes flex and grid styles, buttons, `figure`, `svg`,
  `iframe`; on 4.1 `<details>` too, and the hidden answer shows.

The full list, by version, is in [pitfalls](references/pitfalls.md).

## How to work

1. **Look before writing**: `activity_get` or `section_get` on a neighbour text of the course, to follow its level of headings
   and its habits. A course that already has a style keeps it.
2. **Structure first**: headings, short paragraphs, lists. Many texts need nothing more; a plain and well cut text is a good
   layout.
3. **Give a block a job**, from the table below, then copy it from [snippets](references/snippets.md) and change the words. Two
   or three kinds of blocks in a text, one highlighted box for each screen at most.
4. **Write** with the tool of the scenario, in one call: the HTML goes as it is, without a wrapper, `html` or `body`.
5. **Check**: read the text again with the tool that reads it and give the teacher the link to look at on a phone.

| To show | Block (snippets) |
| --- | --- |
| what the learner will do, how long it takes | `opening` |
| a definition, a rule to keep | `callout` |
| a vocabulary, terms and their meaning | `definitions`, not a table |
| a danger, a deadline | `warning`, once |
| a procedure | `numbered-steps`, `method-box` |
| the stages of a process | `steps-blocks` (two to four), `vertical-flow` (a chain) |
| dates | `timeline`; `timeline-wide` for three or four |
| a classification, levels | `tree`, `pyramid` |
| two criteria crossed, a comparison | `matrix`, `two-columns`, `table` |
| many columns | `table-wide` |
| proportions | `bars` |
| an answer, help on demand | `show-answer`, `hint-ladder` |
| the same step for two systems | `tabs` |
| a full assignment brief | `assignment-brief` |

## Where the text goes

| Surface | First heading | Cleaned |
| --- | --- | --- |
| page, description of an activity | `h2` | no |
| lesson page | `h3` | no |
| book chapter | `h4` on 4.1, `h3` on 5.x | no |
| text area, section summary | `h4` on 4.1, `h3` on 5.x | no |
| question, choice, feedback | none: bold words, short text | no |
| forum post, glossary entry, wiki page | `h4` | **yes**: only the blocks marked "Everywhere" |

An administrator can have every text cleaned (`forceclean`): then the last line applies to the whole site. If a block of the
teacher comes out bare, use the blocks marked "Everywhere".

## Rules

- Sober: no gradient, no shadow, no emoji or decorative icon, no banner that only repeats the title. Colour helps to sort,
  never to decorate, and never carries a meaning alone: the word is there too.
- The fonts and the sizes are those of the theme: no `font-family`, no size in pixels.
- Real structure: headings in order, `ul` and `ol` for lists, `th` with `scope` in tables, an `alt` that says what the picture
  shows. A table is for data, never for placing blocks.
- Anything that must be read stays visible: `details` and tabs hide it from a hurried reader, and it is not printed.
- Keep the words of the teacher. A layout changes the presentation, not the content, unless they ask.
