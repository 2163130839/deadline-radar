# Deadline Radar

**A little clarity for your next big thing.**

Deadline Radar brings competition submissions, internship applications, exams, thesis milestones, and personal commitments into one calm, practical workspace. Instead of hiding a crowded week inside a long to-do list, it surfaces what is overdue, due today, coming this week, and still on the horizon.

The project is designed for a quick, genuinely usable first run: **the browser app works as plain static files without an AWS account, credentials, install, build step, sign-in, or network connection.** Its Amplify Gen 2 definitions are included for a separately deployable AWS authentication and data foundation.

## The problem

Students and independent builders rarely juggle just one kind of deadline. An internship application, a university exam, a competition submission, and a thesis review may all compete for attention in the same week. Ordinary lists make these commitments look equally distant, calendars hide task details, and a tool gated behind cloud setup is difficult to adopt at the moment someone needs clarity.

Deadline Radar is built around three useful questions: **What is due next? Which commitments are clustering together? What is a small next step?**

## Features

- **Three synchronized views.** Radar groups open commitments by urgency; List combines searchable records with category and status filters and due-date or priority sorting; Calendar shows a color-coded month and a per-day agenda.
- **Clear countdowns and honest status.** Exact local due dates and times, overdue and upcoming countdowns, priority, completion, and progress all stay visible. Completing an item gives a small acknowledgment and updates the completion summary.
- **Flexible deadline records.** Create and edit a title, category, due date and time, priority, status, notes, a milestone checklist, and any combination of 7-day, 3-day, 1-day, and same-day in-app reminders.
- **Schedule-clash warnings.** The app flags a calendar week with three or more open items, or a single day with two or more, and lets you jump straight to the affected date.
- **Fast entry.** Quick add understands optional ISO dates, optional category words in English or Chinese, and optional times: `AWS Amplify submission 2027-01-15 competition`. When no date is provided it chooses 5:00 PM tomorrow in the local timezone.
- **Local-first storage and portable backups.** Records persist in browser `localStorage`; export and import use a validated, versioned JSON format. Four generic, future-dated examples appear on first run, and Reset sample data restores them after confirmation.
- **Bilingual and responsive.** English is the default. The 中文 toggle persists its setting; cards, dialogs, menus, messages, statuses, categories, and calendar weekday and month labels are translated. Layouts adapt to phones and smaller screens.
- **Accessible basics.** Native form labels, named icon buttons, visible keyboard focus, Escape-close dialogs, a skip link, keyboard shortcuts, and reduced-motion support make common actions easier to reach.

## Screenshots

**Screenshot placeholders:** insert a desktop Radar view, a mobile Radar view, the deadline editor, and the calendar with its day agenda before submission. No screenshots have been generated or supplied with this draft.

## Architecture

### Static, browser-ready application

`index.html`, `styles.css`, `app.js`, and `logic.js` are plain browser files. No framework, CDN, external font, API endpoint, or bundled dependency is needed for local use. The interface stores editable deadlines under `deadline-radar-records-v1` and the preferred language under `deadline-radar-language-v1` in `localStorage`. It runs directly from `index.html`; `npm run build` is only an optional convenience for preparing an Amplify Hosting artifact in `dist/`.

`logic.js` contains shared, side-effect-free date, urgency, conflict, countdown, reminder-window, search/sort, quick-add, and import-validation functions. The same code works as a browser global (`window.DeadlineLogic`) and as a CommonJS module (`require('./logic.js')`), which keeps Node tests independent of the UI.

### AWS Amplify Gen 2 foundation

- `amplify/auth/resource.ts` defines email sign-in.
- `amplify/data/resource.ts` defines the `Deadline` Amplify Data model with typed category, priority, and status fields; due date, notes, JSON milestones, reminder offsets, and owner-based authorization.
- `amplify/backend.ts` assembles Auth and Data, and `amplify.yml` configures an Amplify Hosting Gen 2 pipeline.

The shipped browser experience is intentionally a **local-only, static app**: it does not create a cloud account, contact AWS, or sign in, and the forms do not yet synchronize records with the provisioned Data model. Connecting authenticated sign-in, per-owner cloud queries, and a carefully designed local-to-cloud migration is a future milestone; local storage and JSON backup remain the dependable baseline. This distinction keeps the first run truthful and avoids silently uploading private deadlines.

## Run locally

1. Open `index.html` in any current browser. No account, install, or terminal is needed.
2. Edit a seeded example, add your next deadline, or choose **+ New deadline** for milestones, reminders, notes, and status.
3. Switch between Radar, List, and Calendar. Your data and preferred language persist in this browser.
4. Use **Export JSON** regularly for a portable backup. Imports are validated and explicitly confirmed before replacing records.

For the optional hosting-artifact builder and tests, use Node.js 20 or newer:

```sh
npm run build
npm test
```

`npm run build` copies only the four browser assets to `dist/`; it does not bundle or transform the application. Run `node --test` directly to execute the pure-logic tests with Node’s built-in test runner. To use the editable static files without running the build, open `index.html` instead.

## Deploy with AWS Amplify Gen 2

1. Push the repository, including `amplify/`, `amplify.yml`, and `package.json`, to a Git provider supported by AWS Amplify Hosting. AWS account access, hosting permission, and a correctly scoped deployment service role are required for this cloud step.
2. In the AWS Amplify console, create a **Gen 2** app from the Git repository and choose the intended branch. Amplify reads `amplify.yml` and installs the CDK, Constructs, Amplify backend, and backend CLI development dependencies.
3. The backend pipeline runs `npx ampx pipeline-deploy --branch "$AWS_BRANCH" --app-id "$AWS_APP_ID"`, which provisions the declared email auth and owner-authorized data model. The frontend runs the test script, copies the four static assets into `dist/`, and publishes them through Amplify Hosting.
4. After deployment, check the build logs for both the backend stage and the static frontend artifact. Verify that Hosting serves the Radar interface and that Auth and Data resources appear in the Amplify console. The deployed static site **continues to use browser-local records**; there is no live cloud-sync claim or requirement to sign in to use the UI.
5. To run the provisioned Gen 2 backend from an authenticated development client while keeping production publication on the Hosting build pipeline, install dependencies and start the backend sandbox from a developer account with AWS credentials:

```sh
npm install
npx ampx sandbox
```

The sandbox command creates temporary development resources and is **not** needed for `index.html`, local tests, or the Amplify Hosting build. Avoid committing credentials, generated sandbox secrets, or real user records.

## Roadmap

1. Add optional Cognito email sign-in and Amplify Data synchronization with explicit ownership, conflict handling, and visible sync state.
2. Design an opt-in browser-to-cloud migration with clear consent, deduplication, export-before-import, and recovery.
3. Offer background, scheduled browser reminders only where permission and platform support allow; keep today’s quiet in-app reminder behavior.
4. Explore configurable study and application planning, recurring academic milestones, shareable calendars, and timezone-aware collaboration.
5. Add polished, real screenshots and user-tested bilingual copy to the hackathon submission.

## GitHub project reconnaissance

A pre-build project comparison and its 100 cached project records, star counts, URLs, and individual design lessons are recorded in `docs/research-notes.md`. The notes explicitly distinguish a locally supplied GitHub Search API snapshot from live star-count verification; outbound network access was unavailable while this build was prepared.
