# TravelOps Frontend

A responsive, front-end-only operations workspace for travel agencies. It brings clients, visa applications, document reviews, and team tasks into one role-aware dashboard.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and quality checks

```bash
npm run build
npm run lint
npm run typecheck
```

## Included features

- Agency owner dashboard with KPI cards, application trend chart, recent activity, deadlines, and tasks to focus on.
- Role switcher for Agency Owner and Processing Officer previews.
- Client directory with search, client-type filters, and a client profile detail panel.
- Application list with search, status filter, progress, checklist, timeline, and status advancement.
- Document center with folder navigation, search, file details, explicitly assigned officer files, and an editable role permission matrix.
- Task list and Kanban views with task detail drawer, assignee, priority, due date, and subtasks.
- Officer portal that limits the preview to directly assigned cases and documents, with approve, reject, and correction-request review actions; the client directory shows a restricted-access state.
- Responsive sidebar, tables, cards, dialogs, and drawers for desktop, tablet, and mobile layouts.
- Loading, empty, toast feedback, and restricted-access states.

## Project structure

```text
src/
  app/                 Next.js App Router entry point, metadata, and global styles
  components/          Workspace shell, reusable UI primitives, and icons
  data/                Typed static demo records
  lib/                 Small shared helpers
```

## Data and access assumptions

- All records are realistic demo data stored in TypeScript. Actions update local component state or show demo feedback; nothing is persisted.
- The role switcher is a presentation aid only. It does not authenticate users or secure data. A production system must enforce tenant and assignment access on the server for every request.
- Officer cases are filtered by explicit assignment, rather than by country. The sample uses a single officer identity, Mei Chen.
- Document permission checkboxes demonstrate the UI only and do not change server permissions.
- The assessment refers to a design reference, but the supplied PDF contains no separate mockup image. This implementation follows a restrained SaaS CRM visual system and the written requirements.

## Suggested next steps

- Connect the UI to authenticated agency and officer APIs with server-side tenant and assignment checks.
- Persist client, task, application, and permission edits; add form validation and confirmation flows.
- Add real document storage, secure downloads, and upload/replace handling.
- Add drag-and-drop Kanban, calendar, audit log, notifications, and workflow automation.
- Add automated component and end-to-end coverage before production release.

## Deployment

This project can be deployed to Vercel or another platform that supports Next.js. Connect the repository, use the default `npm run build` command, and configure environment variables when a backend is added.
