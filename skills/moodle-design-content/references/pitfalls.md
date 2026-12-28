# Pitfalls, by version

What Moodle removes, what an editor removes, what breaks on a phone, in dark mode or in the mobile app. Measured on Moodle 4.1
and 5.3 with theme Boost (and Classic on 4.1), on texts written by the tools of the plugin (`docs/etudes/z292c-2026-12/`).
Moodle always stores the HTML as sent: what follows happens when the text is shown.

## Cleaned surfaces: forum posts, glossary entries, wiki pages

| In the HTML | Moodle 4.1 | Moodle 5.3 | Use |
| --- | --- | --- | --- |
| classes of the theme, `color`, `background-color`, `border-left`, `max-width`, tables, `dl` | kept | kept | |
| `display: flex` or `grid`, `gap`, `columns`, `position`, `aspect-ratio`, `box-shadow` | removed | removed | the classes `d-flex`, `row`, `col-…` |
| `background: rgba(…)`, `linear-gradient`, `var(--…)` | removed | removed | `background-color: #dcebf7` |
| `border-radius` | removed | kept | the class `rounded` |
| `details`, `summary` | removed, **the answer shows** | kept | on 4.1, the answer in a reply |
| `button`, `data-toggle`, `data-bs-toggle` | removed, **the hidden part stays hidden** | same | `details` on 5.x, else plain text |
| `figure`, `figcaption`, `nav`, `footer`, `mark` | tag removed, words kept | same | paragraphs, `strong` |
| `role`, `aria-…`, `tabindex` | removed | removed | |
| `svg`, `iframe`, `input`, picture in `data:` | removed | removed | a file attached, a link |
| `style`, `script`, `onclick` | removed | removed | |

The other surfaces (page, text area, section summary, description of an activity, book, lesson, summary of the course, text,
choices and feedback of a question) are shown as sent, unless the site has `forceclean`: then this table applies to them all.

## Editors: what the next save of the teacher removes

The teacher opens the text in the form and saves it: the editor writes it again.

| In the HTML | Atto (4.1) | TinyMCE on 4.1 | TinyMCE on 5.3 | Use |
| --- | --- | --- | --- | --- |
| `<i class="fa fa-book"></i>`, empty | kept | **removed** | kept | `<i class="fa fa-book" aria-hidden="true">&nbsp;</i>` |
| `<style>` | removed | removed | removed | `style` on the element |
| `onclick` | kept | kept | removed | nothing |
| `<font>` | removed | turned into `span` | turned into `span` | nothing |
| a picture without `img-fluid` | as it is | as it is | the class is added | write it yourself |

On 4.1, TinyMCE also leaves empty `div` of its own in a text that begins with a table or a `pre`: begin with a sentence.

## Interactive blocks

| Block | 4.1 | 5.3 | Mobile app |
| --- | --- | --- | --- |
| `details` | works, keyboard too | same | works |
| collapse or tabs with `data-toggle` alone | works | **dead** | works |
| the same with `data-bs-toggle` alone | **dead** | works | works |
| both attributes | works | works | works |
| `accordion` of Bootstrap 5 | **dead and unstyled** | works | works |
| tooltip | mouse and focus only, nothing on a phone | same | |
| checkbox in a text | not saved, back to empty at the next visit | same | a real activity, or a list |

- What is closed is not printed. In tabs, the arrows move between the tabs and Enter opens one.
- An `id` used twice on a course page (two text areas) opens the wrong block: prefix it with the topic.

## Width

Everything that is wider than the text puts a scroll bar on the **whole** text, not only on the block.

- `.row` alone: its negative margins make it wider than the text, on a computer too. `row mx-0` always.
- `.table` with four columns or more: `table-responsive` around it, with `tabindex="0"`, `role="region"` and `aria-label` so that
  it scrolls with the keyboard. The same `tabindex` on `pre`.
- In a text area (course page), Moodle inherits `overflow-wrap: anywhere`: the columns of a table shrink below the width of a word
  and "Condensation" shows on three lines. `style="overflow-wrap: break-word; word-break: normal;"` on the `table` puts it right.
- Pictures: `img-fluid`. The attributes `width` and `height` are fine beside it; a width in `style` is not.
- `iframe`: `width: 100%; aspect-ratio: 16 / 9`, never 560 × 315.
- A long address: a link on words. A fixed `height` on a box: the text leaves it when the reader enlarges it.
- Two columns: `col-12 col-md-6`. Never columns in pixels.

## Colours

- Dark mode exists on 5.x when the site turns it on. A pale background alone gives white on pale (contrast 1.2), a dark text
  colour alone gives dark on dark (1.8). Background and text colour together stay readable.
- Greys such as `#999` are too pale (2.7). Leave small text in the colour of the theme.
- `bg-primary`, `badge bg-primary` with `text-white`: contrast 1.4 on a site whose colour is yellow. The button `btn btn-primary` is
  safe, the theme picks its text colour.
- Coloured badges: `badge-primary` belongs to 4.1, `text-bg-warning` to 5.x. Fix both colours in `style`.

## Headings and tables

- The title of the activity is already `h1` (or `h2`): never `h1` in a text, and no jump from `h2` to `h4`.
- A bare `h2` is as big as the title of the page: `<h2 class="h4">`.
- `caption` is bigger than a heading in Moodle: `style="font-size: 1rem; line-height: 1.5;"`.
- A `table` without the class `table` has neither lines nor padding.

## Filters

The filters of the site change the text when it is shown.

- `(y)`, `8-)`, `:-)` become pictures: write "(yes)", or `8 -)`.
- A web address becomes a link by itself.
- The exact name of an activity of the course becomes a link, in the colour of the links: on a dark block it cannot be read
  (contrast 1.6). Keep such names out of dark blocks.
- `\( … \)` becomes a formula, also inside a coloured block.

## Files

- Attach the picture first, then write `@@PLUGINFILE@@/` and the `filename` that the answer gave: a second file of the same name
  is stored as `name-2.png`.
- A picture in `data:` makes the text heavy and disappears from the cleaned surfaces.

## Mobile app

The app shows the same blocks, opens `details`, collapses and tabs (it has its own code for them) and swaps the icons of the
theme for its own. Fixed widths overflow there too.

- A table without `style="overflow-wrap: break-word; word-break: normal;"` is squeezed there and its words are cut anywhere, even in
  `table-responsive`; with it, the frame scrolls as on the site.
