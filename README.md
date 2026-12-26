# BriefReady

Orbit Finch · Dhir Bhandari

BriefReady turns a client message into an editable project brief. It separates confirmed requirements from vague wording and missing decisions, then builds a deliverables checklist and questions you can send to the client.

[Open BriefReady](https://briefready-orbitfinch.onrender.com/) · [Browse source code](https://briefready-orbitfinch.onrender.com/source/) · [Download ZIP](https://briefready-orbitfinch.onrender.com/source/BriefReady-source.zip)

## Round 3 walkthrough

Paste “We already have a logo but need a website. Include login. No login. Maybe a blog. Preview by 4 May 2027 and launch by 8 May 2027. Budget ₹5000.”

1. Select **Source** next to the login conflict to see both client sentences. The logo is a supplied asset. Preview and launch are separate milestones.
2. Check a task, edit a requirement and **Save version** with a project name.
3. Under **Questions**, open **Answer** for the blog and type “Yes”. Check the proposed action and deliverable before applying. You can also defer, exclude or record a requirement. Review resolved answers above the remaining questions.
4. Save again with the same name. **Projects & history** compares the last two saves by default. Choose any pair or open an earlier version. Saving after restoring appends a new version. A different name creates a new project.

Version comparisons use word overlap to pair changes. Large rewrites can appear as a removal and addition. Checkboxes alone do not count as scope changes. Always verify suggestions before sharing.

## Try the bakery example

Open **How it works** and select **Website redesign**. The client asks for a “modern” five-page bakery website with a menu and contact form. They want to go live “soon” and might add online ordering later.

- **Request** shows the original message and highlights a vague phrase. You can switch to **Mobile app** or **Brand identity** to try a different request.
- **Review** shows what the client confirmed, which words need clarification and which decisions are still open. Online ordering stays outside the checklist until the client confirms it.
- **Share** lets you try a sample checkbox and preview a client question, such as “What date do you need, and is it for a preview or the live site?”

Choose **Try this example** to generate the full draft in an empty workspace. If you already have a request or draft, **Back to workspace** returns you to it without replacing your work.

## Review your own request

Paste an English message of up to 10,000 characters. Select **Generate brief** or press **Ctrl+Enter** on Windows and Linux or **Command+Enter** on Mac.

- **Overview** groups confirmed requirements, unclear wording and missing decisions alongside the original quote. Compare the draft with the quote before sharing.
- **Deliverables** tracks checklist progress. Tick an item when you finish it.
- **Questions** lists follow-ups. Choose **Copy questions** to copy only the numbered list for your email.
- **Edit** lets you change, add or remove items across all three tabs. Select **Done** when finished. The original quote stays intact.
- **Copy brief** copies the full draft, including edits, checklist status and the original request. If clipboard access is blocked, copy the selected text from the dialog.

Changing the request leaves the existing draft in place. **Regenerate brief** runs the review again and warns before replacing edits or checklist progress.

## Workspace and privacy

The editor and draft sit side by side on wide screens and stack on phones. The sun and moon controls switch themes. The finch flies into the header on page load unless your device requests reduced motion.

BriefReady processes requests in the current browser tab using English phrase rules. No API key, account or database is required for local use. The theme preference and explicitly saved snapshots stay in the browser. IndexedDB is local to this site and browser profile. Anyone sharing that profile can open saved projects. Delete projects from history when finished. Clearing site data removes history. Unsaved changes and ungenerated request changes are lost on refresh.

The rules can misread unusual phrasing, exclusions or conflicting dates. A flagged phrase is a prompt to ask the client. Review the draft before treating it as agreed scope.

## Run locally

Extract the ZIP and open `dist/index.html` in a modern browser. No build or package installation is required.

For clipboard support, start a local server from the folder containing this README. Use Python 3 and substitute `python3` for `python` if needed.

    python -m http.server 8000 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8000/ in your browser. Press **Ctrl+C** in the terminal to stop the server.

## Explore the source

Open **Source code** in the builder footer. On a phone, tap **Browse files**. Search by filename or path, expand folders and preview code, fonts or artwork. Switch between the formatted and raw README, toggle line wrapping, copy text or download an individual file. **Run locally** provides commands you can copy.

The ZIP contains the project files. The Git bundle contains a single snapshot. To use the bundle, download it from the source page and run these commands in the download folder.

    git clone BriefReady.bundle BriefReady
    cd BriefReady

## Project files

- `dist/index.html` and `dist/style.css` define the responsive workspace, guided tour, themes and animation.
- `dist/app.js` handles the walkthrough, validation, editable rows, checklist and clipboard actions.
- `dist/review.js` contains the sample requests, English matching rules, question templates and plain-text formatting.
- `dist/fonts/` includes DM Sans, Lora and their SIL Open Font Licenses. The logo and illustrations are bundled in `dist/`.
- `tests/review.test.js` checks the same review and export functions that run in the browser.
- `source.html` is the template for the generated file browser. The two Python scripts produce the source downloads and offline app.

## Test the review rules

With Node.js 20 or later, run the following command from the project root.

    node --test tests/review.test.js

The suite checks extraction, source links, conflicts, refinement, scope comparisons, edited exports and input limits.

For a manual check, generate a brief from **Build a modern website quickly.** Expect one deliverable, two vague phrases, five missing decisions and six questions. Edit a question and check the website item. Verify that **Copy brief** includes the edit, checked item and original quote, while **Copy questions** includes only the questions.

## Rebuild the exports

The ZIP and Git bundle omit the generated source browser and its archives to avoid nesting copies of the project. To make the local **Source code** link work, install Python 3 and Git, then run this command from the project root.

    python export_source.py

This creates `dist/source/index.html` and the downloadable files. Run it again after changing the project or README.

To create `BriefReady-Offline.html` with the scripts, fonts and artwork embedded, run the following command with Python 3.

    python export_offline.py

The offline file can generate and edit briefs without a connection. Its source link opens the hosted browser.

## Changes since Round 1

The original plan used English rules and a side-by-side review. The current implementation handles optional requests, exclusions and alternative dates. It adds a guided example, separate checklist and question tabs, editing safeguards, an offline export and a searchable source browser. The planned 20 test cases grew to 32 examples plus four checks. The proposed five-person timing study is still pending.
