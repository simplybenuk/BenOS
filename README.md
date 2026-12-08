# BenOS

**BenOS** is a local-first collection of tiny personal micro-apps.

Think: instruments, not products. Closer to Post-its than platforms.

No accounts. No sync. No cloud.

---

## Current apps

- **Scratchpad** — timestamped local notes with search, shown as Markdown (tables, lists, code) or raw text
- **To-do List** — a priority-ordered list with the top three kept in view and four weeks of done history
- **ISO Week Viewer** — list ISO week numbers and the Monday date for each week in a selected year
- **Layout Builder** — arrange labelled measured rectangles on a fixed canvas for sheet cuts, rooms, and simple spatial plans
- **Wireframe Builder** — sketch responsive page layouts with div-like blocks across desktop, tablet, and mobile breakpoints
- **Journey Board** — arrange journey screenshots, add text and connectors, save reusable journeys, and export high-resolution PNGs for review
- **Screenshot Drop** — paste or drag screenshots into a simple local visual feed
- **Backup** — export all local BenOS data to one JSON file and restore it here or on another device

Retired experiments are left in `apps/` for reference, but are not shown in the launcher:

- `okr-tracker`
- `voice-transform`

---

## Rules

### Architecture

- Each active micro-app has its own folder under `apps/`
- Each app is a single `index.html`
- Apps work standalone by opening their HTML file directly
- The launcher only links to active apps

### Tech

- Browser only
- Vanilla JavaScript
- Inline CSS
- No frameworks
- No build step for active apps

### Data

- Data stays on the local device
- Simple text data uses `localStorage`
- Screenshot-heavy tools may use `IndexedDB`
- No auth or sync
- Data remains until cleared by the user or browser

### Philosophy

- One small recurring problem per app
- No settings screens unless unavoidable
- No abstractions “for later”
- If it becomes precious, it is probably becoming the wrong thing

---

## Structure

```text
BenOS/
├── README.md
├── index.html
└── apps/
    ├── layout-builder/
    │   └── index.html
    ├── iso-week-viewer/
    │   └── index.html
    ├── wireframe-builder/
    │   └── index.html
    ├── journey-board/
    │   └── index.html
    ├── temp-notes/
    │   └── index.html
    ├── todo-list/
    │   └── index.html
    ├── screenshot-drop/
    │   └── index.html
    ├── backup/
    │   └── index.html
    ├── okr-tracker/           # retired experiment
    │   └── index.html
    └── voice-transform/       # retired experiment
        └── index.html
```

---

## Journey Board

Use it for reviewing journeys and workflows where the detail inside screenshots matters.

- Paste or upload screenshots
- Drag cards into a flow
- Hold right click anywhere on the board and drag to pan around
- Add text notes
- Shift-click two items, then connect them with an optional label
- Resize screenshots with `−` / `+`
- Name, switch, duplicate and delete locally saved journeys
- Zoom in/out or fit the journey to the canvas for overview and detail work
- Export the laid-out journey as a cropped, high-resolution PNG unaffected by canvas zoom
- Journeys autosave locally in IndexedDB

---

## Backup

Local-first still means data can be lost with a browser profile. Backup is the escape hatch.

- Scans every `benos` `localStorage` key and `benos_*` IndexedDB database in the current browser
- Downloads the lot as a single `benos-backup-YYYY-MM-DD.json` (screenshots included, base64 encoded)
- Restores a backup file with **Merge** (overwrite only what the file covers) or **Replace** (wipe local BenOS data first, then match the file exactly)
- Shows what a backup file contains before writing anything

Storage is per origin, so a backup taken from `file:///…` and one taken from `http://localhost:8080` are separate sets of data. Close other BenOS tabs before restoring — an open app can save its in-memory state back over the restore.

## How to use

1. Clone the repo.
2. Open `index.html` in a browser.
3. Open an app.
4. Delete it when it stops earning its place.

---

## Archived Engine experiment

`engine/`, `shared/benos-api.js`, and `apps/voice-transform/` remain in the repository as an unused experiment. They are not part of the current launcher or active BenOS app set.

---

## Guiding principle

> If it survives more than a few weeks, it must earn its keep.

BenOS is allowed to be ugly. It is not allowed to be heavy.
