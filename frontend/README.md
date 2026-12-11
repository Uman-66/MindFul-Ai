# MindPulse AI — frontend

The user interface for MindPulse AI, a daily wellbeing check-in for students.
A person writes a few lines, may add a short voice note, adds a little context
about sleep and workload, and then sees one score per day with the parts that
shaped it.

This folder is the whole UI. There is no server call in this version: the data
is mock data plus a draft in the browser.

Stack: React 19, TypeScript, Vite 8, Material UI 7, react-router-dom 7, Inter.

## Run it

```bash
cd frontend
npm install
npm run dev
```

Vite serves the app on **http://127.0.0.1:5173** by default. In the terminal,
hold `Ctrl` and click the URL, or open it by hand.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload. |
| `npm run build` | Typecheck, then build the static files into `dist/`. |
| `npm run typecheck` | Run `tsc --noEmit`. No output means no errors. |
| `npm run preview` | Serve the built files from `dist/` locally. |

Node 20 or newer is expected.

## Pages

| Route | Page | What it does today |
| --- | --- | --- |
| `/` | Welcome | Explains the three steps, shows the "not a diagnosis" note, takes terms and voice consent, then enters the app. |
| `/today` | Today | Greets the person, shows the three check-in steps for today, the 7-day dot row and the current streak. |
| `/checkin/journal` | Journal | Step one: a text area for the day, word count, and a draft saved to localStorage as you type. |
| `/checkin/voice` | Voice | Step two: an optional 30-second recording with a live level meter, play back, record again or delete. |
| `/checkin/context` | Context | Step three: sliders for sleep, study and activity, a workload choice, and a stress rating. Saves the entry. |
| `/checkin/done` | Done | Confirms the save and points to the dashboard or back to Today. |
| `/dashboard` | Dashboard | Range switch (7, 14, 30 days), score with the change since last week, line chart, direction, four contribution bars and the newest entries. |
| `/dashboard/entry/:id` | Entry detail | One saved day: the date, the score, the parts with percentages, the journal text with the words that moved the score marked, and a voice line. |
| `/support` | Support | Help cards that open in place: talk to someone now, coping tools, who to tell, and how the app works. |
| `/support/crisis` | Crisis | Helplines for Pakistan with `tel:` links, three short steps, a call button and a quiet way back. No animation here. |
| `/settings` | Settings | Profile, dark mode, four consent switches, a JSON export of the saved days, a two-step delete, and about rows. |
| anything else | Not found | "Page not found" with a way back to Today. |

## What we built, in order

- **Shell and routes.** One frame with a top bar, a mobile bottom bar and a
  1100px container. All routes live in `src/App.tsx`.
- **Welcome and consent.** Terms and voice consent are stored before any data is
  collected, and the page says plainly that this is not a diagnosis.
- **Today.** The daily start: three steps, a 7-day dot row and a streak count.
- **The check-in steps.** A draft that saves itself, an optional voice recording
  in the browser, the context sliders, then a save into the entry list.
- **Dashboard and entry detail.** One line chart drawn by hand with SVG, the
  change since last week, a direction card, contribution bars, and a full read
  of one day with its keywords marked.
- **Support and crisis.** Help that does not alarm: cards that open in place and
  a fast page with real phone numbers and three steps.
- **Settings.** Consent switches, a working JSON export, a confirm-then-clear
  delete, and a plain note that sign out is not available yet.
- **Dark mode and motion.** Two palettes with the same key names, a toggle in
  the app bar and in Settings, and soft, short animation that stops when the
  system asks for less motion.
- **Texture pass.** Cards got layered shadows, a top highlight and a faint dot
  grid. The bars, chart, app bar and empty states got the same treatment.

## Design rules in force

Colours come from `src/theme.ts` only. A page must not hold a hex value: the
`tokens.colors.*` values are CSS variables, so they follow the mode.

### Palette

| Name | Light | Dark |
| --- | --- | --- |
| background | `#F7F9FC` | `#0B1020` |
| surface | `#FFFFFF` | `#131A2E` |
| border | `#E2E8F0` | `#243049` |
| text primary | `#0F172A` | `#E7EDF7` |
| text secondary | `#64748B` | `#93A2BC` |
| primary | `#4F46E5` | `#818CF8` |
| primary dark | `#3730A3` | `#6366F1` |
| primary light | `#EEF2FF` | `#1E2745` |
| text on primary light | `#3730A3` | `#C7D2FE` |
| accent | `#14B8A6` | `#2DD4BF` |
| accent light | `#CCFBF1` | `#10302C` |
| good | `#22C55E` | `#4ADE80` |
| warn | `#F59E0B` | `#FBBF24` |
| focus ring | `#6366F1` | `#A5B4FC` |

Dark mode is off-black, never pure black, and the text is never pure white.

### Type

Inter, loaded from `@fontsource/inter`, weights 400, 500, 600 and 700.

- `h1` 28px / 700
- `h2` 20px / 600
- `body1` 16px / 400, line height 1.5
- `subtitle2` 14px / 500
- `caption` 12px / 400
- `button` 14px / 500, no capitals
- Kicker: 11px, 600, uppercase, letter spacing 0.12em

### Space and shape

- Spacing steps are 8px: `theme.spacing(1)` is 8px.
- Card padding is 24px, page padding 16px on mobile and 32px on desktop.
- Radii: card 12px, control 8px, pill 999px.

### Light and dark

The choice is saved in localStorage as `mp.theme` (`light` or `dark`). With no
saved value the app follows `prefers-color-scheme`. `applyStoredTheme()` runs
before the first paint, so a dark screen never flashes light. The toggle is an
icon button in the app bar and a switch in Settings.

Other keys: `mp.terms`, `mp.voiceConsent`, `mp.draft`, `mp.lastVoiceSeconds`,
`mp.shareData`, `mp.reminderOn`, `mp.reminderSound`.

### Motion

- Page change: 180ms fade and an 8px rise.
- Cards in a list: 40ms apart, capped at 240ms.
- Buttons and switches: 120ms colour and transform.
- The chart line draws in once, the bars grow once.
- `prefers-reduced-motion: reduce` turns all of it off, in CSS and in the chart
  and page wrapper, so nothing moves and nothing stays hidden.
- The crisis page has no animation at all.

### Focus

Every control shows a 2px focus ring, offset 2px: `#6366F1` in light,
`#A5B4FC` in dark. It comes from the theme, so links, buttons, switches and the
chart points all get it.

### Content rules

- Plain words. Never a clinical term: use "signals", "trend" and "check-in".
- Never red. The score uses good and warn colours only.
- A score screen always carries `DisclaimerLine`.
- Voice and video stay off until the person turns them on.

## Folders

```
src/
  main.tsx            app entry, theme mode provider
  App.tsx             routes
  theme.ts            palettes, tokens, MUI theme per mode
  types.ts            shared data types
  mock/               sample entries, profile, support items
  pages/              one file per route
  components/
    AppShell.tsx      top bar, mobile bar, page frame
    theme/            mode provider and storage
    motion/           page transition, stagger helpers, reduced motion hook
    ui/               PageTitle, SurfaceCard, EmptyState, DisclaimerLine, Kicker
    today/            steps row, week dots, loading and error states
    welcome/          explainer card, loading and error states
    dashboard/        chart, bars, score, direction, recent rows, helpers
    support/          help cards
    settings/         setting row, local storage helpers
    checkin/          draft storage and the in-memory entry store
```

## Mock today, real later

- Saved days come from `src/mock/entries.ts` (14 sample days). `addCheckin` in
  `components/checkin/store.ts` adds a new day to an in-memory list for the
  session. A page reload goes back to the sample days.
- The draft (`mp.draft`), consent switches and theme are the only things kept in
  localStorage.
- There is no backend call yet. The score, the parts and the advice are
  calculated in the page or read from the sample data.
- `src/mock/profile.ts` holds one sample student.

## Known gaps

- **Delete all my data** clears the draft and the `mp.*` settings, but it cannot
  clear the in-memory entry list: `store.ts` has no reset export.
- **Dashboard range switch** works with a scripted click and with the keyboard,
  but a real mouse click inside the preview panel did not register one time.
  It needs a check in a normal browser.
- **Build size.** `npm run build` prints a warning that one chunk is larger than
  500 kB. It still builds. Code splitting is the fix when it matters.
- **Sign out** is a note, not a button. There is no account system yet.
- **Rozan** is listed on the crisis page without a number, because no number was
  supplied for this version. Ask the student support office for the current one.
