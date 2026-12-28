# Deadline Radar: a quieter way to keep important work moving

I began Deadline Radar with a problem I recognized too easily: the weeks when everything important seemed due at once. There was a competition submission I wanted to get right, an internship application that needed more than a quick résumé upload, an upcoming exam, and a thesis proposal that required several steps before the actual defense. Each commitment mattered for a different reason. None of them politely waited for the others to finish.

The hardest part was not that I had no calendar or task list. It was that a calendar showed appointments, a conventional list made an exam and a project sound equally distant, and a note containing everything did not tell me where to look first. I could remember a deadline, or I could try to remember all of my deadlines while getting on with the work. That is a tiring use of attention.

I wanted a small tool that answered three practical questions at a glance: What is actually next? Are several demanding things converging in the same week? And what is a manageable step toward finishing something? That became Deadline Radar.

## Start with a calm, usable first run

The application opens directly as a static site, without asking for an account or waiting for a cloud service to be provisioned. Four generic examples show the intended range: a hackathon submission, an internship application, a thesis proposal defense, and an exam. Their due dates are calculated from the day the application is opened, so the examples are useful on a new demonstration as well as on a later visit. They are examples, not personal records, and a user can reset them at any time after confirmation.

Radar, List, and Calendar are three lenses on the same deadlines. Radar sorts open commitments into Overdue, Today, This week, and Later. List offers full-text search across notes and milestones, category and status filters, and due-date or priority sorting. Calendar combines a monthly grid with a detailed agenda for whichever date is selected. Editing a deadline from one view immediately updates the others, rather than making the person reconcile several copies of the same plan.

A real deadline needs more than a title and a red warning. Each record includes a category, precise local due date and time, priority, current status, optional notes, a checkable milestone list, and configurable reminder offsets for seven days, three days, one day, and the day itself. Reminder banners appear inside the application when a selected window is reached; the design does not claim to send background notifications while the site is closed. Marking something complete updates the completion summary and gives the user a brief, intentional acknowledgment.

I also wanted the calendar to surface collisions without pretending to calculate anyone’s capacity. When three or more open deadlines fall in the same calendar week, or when two share a date, the interface names that week or day and provides a link into its calendar view. That simple notice makes an overlooked cluster visible early enough to rearrange the work.

## A deliberate technical choice

I built the frontend with semantic HTML, plain CSS, and ordinary browser JavaScript. It has no frontend build prerequisite, component framework, external font request, or application CDN. A user can open `index.html` and use the tool offline; a more convenient `npm run build` is only used to prepare the four static browser assets for hosting. The palette uses warm, light neutrals and a coral accent. Cards, modal forms, labels, keyboard focus, a skip link, reduced-motion preferences, and layouts down to mobile form part of making the tool feel usable rather than merely functional.

The browser is the honest first home for the data. Deadline records live in `localStorage`; a portable versioned JSON export and validated, explicitly confirmed import provide an escape hatch. The language preference persists too. English is selected by default, with an in-app 中文 switch for navigation, dialogs, reminders, statuses, categories, and calendar labels. If browser storage is blocked or full, the current page can still operate in memory and warns the user that changes might not survive closing the tab.

Deadline logic has a separate home in `logic.js`. It classifies urgency, computes countdown data, detects conflicts, parses quick-add lines, calculates overview statistics, filters and sorts records, and validates imported JSON without touching the document. The same file exposes a browser global to the static frontend and a CommonJS export to Node. That makes tricky behavior independently testable without spinning up a UI framework or mocking cloud services.

## Where Amplify fits

The project contains a real Amplify Gen 2 backend definition as well as the static-first experience. `amplify/auth/resource.ts` declares email-based authentication. `amplify/data/resource.ts` declares an owner-authorized `Deadline` model, including typed category, priority, and status fields plus a JSON milestone checklist and reminder offsets. `amplify/backend.ts` assembles those resources. The Hosting build specification runs the Gen 2 pipeline deployment for the backend and publishes the tested static frontend artifact.

That distinction is deliberate. Having a cloud-ready definition is not the same thing as having implemented synchronization. The interface delivered today stays local; it does not create accounts, make AWS calls, or quietly send someone’s deadlines anywhere. Hosting can publish the tool and the Gen 2 resources can be provisioned for a future authenticated client, but a cloud deployment does not currently convert locally saved entries into owner-synchronized records. The immediate benefit is a usable product without cloud-account friction, with an understandable architectural path when the privacy and migration behavior is ready.

## What I would build next

My next step would be optional sign-in and a genuinely owner-scoped Data sync layer, preceded by an explicit migration flow with a backup, clear consent, duplicate handling, and useful recovery. Then I would explore real device-supported scheduled notifications with specific permission requests and a quiet fallback, recurring academic milestones, and optional calendar import or export. I would also test the Chinese copy with native readers and publish real desktop and mobile screenshots rather than leave placeholders in the submission materials.

Deadline Radar is intentionally modest about its promises. It does not decide which commitment matters most to a person; it helps that person see the commitments they already chose, recognize when the week is getting crowded, and take the next useful step. In a moment when many worthwhile things are competing for attention, clearer deadlines can be a small but meaningful form of relief.
