# BriefReady

**Orbit Finch · Dhir Bhandari**

Turn an English client message into a brief, a deliverables checklist and questions for the client. Review source sentences, resolve conflicting instructions and compare saved versions as scope changes.

[Open the app](https://briefready-orbitfinch.onrender.com/) · [Browse the source](https://briefready-orbitfinch.onrender.com/source/) · [Download the ZIP](https://briefready-orbitfinch.onrender.com/source/BriefReady-source.zip)

[Round 3 features, architecture, tests and roadmap](https://github.com/ItzDzire/BriefReady_OrbitFinch/blob/main/ROUND3.md) · [Product PDF](https://briefready-orbitfinch.onrender.com/BriefReady-Round-3.pdf)

## Clone and run

Use Git 2.28 or newer, Python 3.9 or newer and a recent Chrome, Edge, Firefox or Safari. The browser app uses plain HTML, CSS and JavaScript. There are no packages to install, environment variables, API keys or database services to configure.

Run these commands in a terminal. On Windows, replace `python3` with `py -3` if needed.

    git clone https://github.com/ItzDzire/BriefReady_OrbitFinch.git
    cd BriefReady_OrbitFinch
    python3 export_source.py
    python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

Open `http://127.0.0.1:8000/`. You should see a client request box, three examples and an empty draft. Stop the server with Ctrl+C.

The export command builds the **Source code** page, ZIP and Git bundle. Run it again after editing the project. You can skip it if you only need the brief builder. For a ZIP download, extract it, enter the BriefReady folder and run the two Python commands above.

## Try a complete project

Paste this request and select **Generate brief** or press Ctrl+Enter (Command+Enter on macOS).

We already have a logo but need a website. Include login. No login. Maybe a blog. Preview by 4 May 2027 and launch by 8 May 2027. Budget ₹5000.

1. Check **Overview**. Select **Source** beside the login conflict. Both contradictory sentences should appear. The supplied logo stays off the checklist. Preview and launch have separate dates.
2. Open **Deliverables**, tick Website and select **Save version**. Give the project a name.
3. In **Questions**, open **Answer** below the blog question and type “Yes”. Confirm that the action is **Add to checklist** and the task is Blog. Select **Apply answer**. Answer the login question with “No” and choose **Exclude**. Website should remain checked, Blog should be unchecked and the login warning should clear.
4. Use **Edit** to correct individual rows, then **Done**. Use **Copy questions** to share only open questions. **Copy brief** includes the full request, applied answers and checklist. Check for sensitive information before sharing.
5. Save again with the same name. Open **Projects & history** to compare v1 with v2. Look for Blog as an added task. Select v1 under **Version to open** and choose **Open version** to restore it. Earlier versions remain intact.

Changing the request leaves the previous draft visible. **Regenerate brief** replaces it and asks before discarding edits. Save a version first. Generating the same request again jumps to the existing draft. A new name starts a separate history. Saving an identical draft and note twice in succession keeps one version.

## Storage and recovery

- A temporary session copy restores the current request, draft, edits and unfinished answers on refresh. **New brief** clears it. Use **Save version** before closing the tab.
- Explicit versions use IndexedDB in the current browser profile and site. Other browsers, devices, ports and hostnames have separate histories. Anyone using the same profile may see saved projects.
- **Delete project** removes the selected saved history after confirmation. The open working copy stays available until you start a new brief. Clearing site data removes saved versions.
- Requests are analysed in the browser. The app does not send messages, upload briefs or sync to a server.

## Tests

Install Node.js 20 or newer. From the repository root run the following commands.

    node --check dist/app.js
    node --test tests/review.test.js

The 53 tests cover event versus delivery dates, invalid dates, extraction, input boundaries, conflicts, evidence, answer validation, checklist preservation, version comparisons and plain-text exports. Use the project example above for the main browser test. Also check these cases in a fresh browser profile.

- **Open history before saving.** Instructions for saving the first project.
- **Submit spaces, punctuation or more than 10,000 characters.** An inline message and no replacement of the existing brief.
- **Apply a blank answer or empty checklist item.** The question stays open with a correction prompt.
- **Refresh while typing an answer or editing a task.** The in-progress text returns.
- **Save twice without changing the draft or note.** The version number stays the same.
- **Choose the same version on both sides.** No scope changes.
- **Cancel opening a version or starting over.** The working draft stays intact.
- **Use a narrow screen or switch themes.** The panels stack on phones and the controls stay usable.

## Troubleshooting

- If port 8000 is in use, replace it in both the command and URL. Return to the original address to see that address’s history.
- If the clipboard is blocked, use the selected text in the copy dialog. To paste, focus the request box and press Ctrl+V or Command+V.
- If storage is unavailable or full, copy the brief before refreshing or leaving. Private browsing may discard storage when closed.
- If the source page is missing, run `python3 export_source.py` from the project root. If Git reports an unknown option, check `git --version`.
- For a portable copy, run `python3 export_offline.py`. Open the resulting BriefReady-Offline.html. Browser storage and clipboard permissions for local files vary. The source link opens the hosted site.

## Code and deployment

- `dist/review.js` contains the rule engine, answer handling, comparison and export functions shared with the Node tests.
- `dist/app.js` manages the editor, session recovery, IndexedDB and walkthrough. `dist/index.html` and `dist/style.css` provide the layout and themes.
- `source.html` is the source browser template. Fonts, artwork and font licences live under `dist/`.
- Render publishes `dist` from `main` after running `node --test tests/review.test.js && python3 export_source.py`. The generated downloads exclude themselves to avoid nested archives.

## Limits

The English rules can miss unusual phrasing and cannot verify what the client intended. Check suggested scope actions before applying them. Comparisons use word overlap, so a large rewrite can appear as a removal and an addition. Completion ticks alone do not count as scope changes. The planned five-person usability study has not been conducted.
