# BriefReady • Round 3 release

[Live workspace](https://briefready-orbitfinch.onrender.com/) · [Product PDF](https://briefready-orbitfinch.onrender.com/BriefReady-Round-3.pdf) · [Setup and walkthrough](https://github.com/ItzDzire/BriefReady_OrbitFinch#readme)

## Three improvements since Round 2

- **Context-Aware Requirement Analysis.** Existing assets, requested work, optional items and exclusions have different effects on the checklist. Inspect Source to see the wording behind a decision. Check conflicting scope, dates or budgets before quoting. Preview, launch, delivery and event dates can serve different purposes.
- **Interactive Client Clarification and Brief Refinement.** Enter an answer alongside its question. Review the proposed action and task before applying it. A decision can record a requirement, include a task or exclude it. Changes preserve unrelated manual work and completed tasks.
- **Project History, Version Comparison and Scope Change Detection.** Name projects, save snapshots with notes, reopen old drafts and compare any two versions. Review added, removed and modified requirements, deliverables, deadlines and budgets. Opening a snapshot keeps later versions available.

## Other features and fixes

- Start with pasted text or a website, app or branding example. Generate from the keyboard or use the button. Follow the built-in guide, switch themes and use the stacked layout on phones.
- Review the original request, confirmed details, vague language, missing decisions and clarification questions. Edit rows and track checklist progress. Copy the brief or open questions as text. Use manual selection if clipboard access fails.
- Recover unfinished edits on refresh. Repeating a request reuses the current draft. Consecutive identical saves with the same note keep one snapshot. Confirm before replacing edited work.
- A poster due on 10 April for an event on 14 April has one deliverable and two distinct dates. Invalid calendar dates need correction before they can serve as deadlines.
- Inspect files, search filenames, toggle raw Markdown, download individual files, a ZIP or a Git bundle, or build a standalone HTML file locally.

## Architecture and data flow

- Render serves static assets. The editor in dist/app.js sends the request to dist/review.js in the same browser. The engine splits text, applies English rules and retains source sentences. No client text is sent to an analysis service.
- The editor tracks pending answers separately from applied decisions. Session storage holds the current tab's work. IndexedDB holds named versions for this browser profile and site. Clearing site data removes them. Other people using that profile can open them.
- Comparison groups related items by category and uses text similarity to match edits. A major rewrite may appear as two changes. Completion ticks alone do not change scope. Review all suggestions before sharing.
- Render runs the Node tests and Python source exporter before publishing dist. The ZIP and bundle are portable snapshots. Use GitHub for the full commit history.

## Verification

The release suite passed 53 automated tests. Run node --test tests/review.test.js from the repository root. Coverage includes malformed input, dates and leap years, context, evidence, conflicting requirements, answers, preservation of edits, comparison and text output.

Browser checks on Render covered empty and oversized requests, source evidence, checklist edits, refresh during an answer, applying an answer, duplicate saves, comparison, restore, copy and cancelling a reset. Repeat the README example to verify that Blog appears in v2 and restoring v1 recovers the previous questions. These checks do not measure user productivity.

## Six-week roadmap

- **Week 1.** Observe five freelancers completing comparable briefs manually and with BriefReady. Alternate task order. Target 25% lower median time with no increase in missed requirements or incorrect commitments. This is an unmeasured goal.
- **Weeks 2–3.** Add versioned JSON backups and an import preview. Verify a three-version project in another browser, including notes and completed tasks. Reject malformed files without altering existing projects and handle duplicate names explicitly.
- **Weeks 4–6.** Prototype printable client briefs, then editable Word output. Test long pages, rupee amounts and exclusion of internal notes. Automate editing, refresh, restore and export in a browser before release.
