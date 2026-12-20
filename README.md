# BriefReady

Orbit Finch · Dhir Bhandari

Paste a project request, compare it with the draft, and edit the brief before sharing it. Everything runs in the browser. There is no build step, external API key, inbox integration or database.

## Run

Open **dist/index.html** in a modern browser. For the Clipboard API, serve the directory over localhost with Python 3.

    python3 -m http.server 8000 --directory dist

Visit http://localhost:8000/ and paste **Build a modern website quickly.** Select Generate brief or press Ctrl+Enter (Command+Enter on Mac). The draft should show one website, two ambiguous phrases, five open decisions and six questions.

Try **Build a modern 5-page website by 12 March 2027 without login.** Confirm the scope and date. Login is explicitly excluded. Open Deliverables and tick the website. Edit a question, then copy the full brief. Check the original quote, the edited text and the checked box. Copy questions returns only the numbered list.

## Workspace

Use the moon or sun button to switch between light and dark modes. The browser remembers only the theme preference when storage is available. The request stays next to the draft on wide screens. Phones use a stacked layout. Use the tabs to review the draft, follow checklist progress and edit client questions. The interface respects the system reduced-motion preference.

## Implementation

- `dist/index.html` and `dist/style.css` implement the responsive two-panel form, tabs and dialogs.
- `dist/review.js` contains the examples, English phrase rules, decision checks, question templates and plain-text export. It exposes the same functions to browsers and to Node tests.
- `dist/app.js` manages one in-memory draft, form validation, tab navigation, checklist progress and the editable rows. It inserts user input as text. Clipboard denial opens a manual selection dialog.
- `dist/finch.png` is the team mark from the original proposal. The mountain backgrounds and folded bird are local WebP illustrations. Interface icons are SVGs. DM Sans and Lora ship with their SIL Open Font Licenses in `dist/fonts/`.
- `tests/review.test.js` includes 32 labelled requests and four additional checks. Run with Node 20 or later.

    node --test tests/review.test.js

The downloadable snapshot contains the application, tests and this documentation. The optional repository page and downloads can be regenerated with Python 3 and Git by running `python3 export_source.py` in the project root. The app works independently of the repository page. To export a single HTML file with embedded artwork, fonts and scripts, run `python3 export_offline.py`.

## Changes since Round 1

The original proposal separated the request and brief and used English rules. The implemented version adds explicit handling for mixed optional clauses, exclusions, alternate dates and several kinds of project. It warns before replacing edited work and when the input no longer matches the displayed draft. The checklist and question list each have their own tab. The 20-case test plan grew to 32 examples plus four checks.

## Limitations and privacy

The rules can miss unusual work, interpret a reference as scope, or misread complex negation and conflicting time expressions. The output is a draft for human review. It does not estimate cost, confirm real availability or send messages. A five-person time study is still planned. No time savings have been measured.

Input is limited to 10,000 characters. The app does not persist requests. Reloading discards the current draft. Full exports include the original request verbatim, so remove confidential details before pasting. The clipboard and its history are controlled by the browser and operating system.
