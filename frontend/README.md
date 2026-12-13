# MindPulse AI — frontend

The user interface for MindPulse AI, a daily wellbeing check-in for students.
A person writes a few lines, may add a short voice note, adds a little context
about sleep and workload, and then sees one score per day with the parts that
shaped it.

This folder is the whole UI. Sign-in is real, through Supabase Auth. There is
no other server call: the data is mock data plus saved days in the browser.

Stack: React 19, TypeScript, Vite 8, Material UI 7, react-router-dom 7,
Supabase JS, Inter.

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

## Environment

Sign-in needs two variables. Copy the example file, then fill it in:

```bash
cp .env.example .env.local
```

| Variable | What it holds |
| --- | --- |
| `VITE_SUPABASE_URL` | The project URL, e.g. `https://abcdefgh.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | The public anon key. Safe in the browser. |

`.env.local` is git-ignored. On Vercel, add the same two variables to the
project and redeploy. The anon key is public by design, because Row Level
Security is what protects the data. The `service_role` key must never go into a
`VITE_` variable or any other frontend file.

With no values the app still starts: `src/lib/supabase.ts` exports
`supabase = null` and sign-in falls back to a local account in `mp.user`.

## Pages

| Route | Page | What it does today |
| --- | --- | --- |
| `/` | Welcome | Explains the three steps, shows the "not a diagnosis" note, takes terms and voice consent, then enters the app. A signed-in visitor goes straight to `/today`. |
| `/signin` | Sign in | Email and password with calm validation, a quiet switch between "Sign in" and "Create an account", and a calm error line in amber. Uses Supabase Auth and goes to `/today`. |
| `/today` | Today | Greets the person, shows the three check-in steps for today, the 7-day dot row and the current streak. |
| `/checkin/journal` | Journal | Step one: a text area for the day, word count, and a draft saved to localStorage as you type. Shows the safety card when the words suggest self-harm. |
| `/checkin/voice` | Voice | Step two: an optional 30-second recording with a live level meter, play back, record again or delete, and an optional short transcript. |
| `/checkin/context` | Context | Step three: sliders for sleep, study and activity, a workload choice, and a stress rating. Saves the entry. |
| `/checkin/done` | Done | Confirms the save and points to the dashboard or back to Today. |
| `/dashboard` | Dashboard | Range switch (7, 14, 30 days), score with the change since last week, line chart, direction, four contribution bars and the newest entries. |
| `/dashboard/entry/:id` | Entry detail | One saved day: the date, the score, the parts with percentages, the journal text with the words that moved the score marked, and a voice line. |
| `/support` | Support | Help cards that open in place: talk to someone now, coping tools, who to tell, and how the app works. |
| `/support/crisis` | Crisis | Helplines for Pakistan with `tel:` links, three short steps, a call button and a quiet way back. No animation here. |
| `/settings` | Settings | Profile, dark mode, four consent switches, a JSON export of the saved days, a two-step delete, sign out, and about rows. |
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
  delete, and sign out.
- **Dark mode and motion.** Two palettes with the same key names, a toggle in
  the app bar and in Settings, and soft, short animation that stops when the
  system asks for less motion.
- **Texture pass.** Cards got layered shadows, a top highlight and a faint dot
  grid. The bars, chart, app bar and empty states got the same treatment.
- **Warm palette.** The blue and indigo are gone. Both modes are warm parchment,
  olive, terracotta and gold now, with soft dot grain, warm shadows and no pure
  white or pure black.
- **Sign in, saved days and the safety check.** A real `/signin` page, check-ins
  that survive a reload in `mp.entries`, and a calm inline card when the words
  suggest self-harm.
- **Real sign-in.** Supabase Auth replaced the local account. A reload keeps the
  session, the account menu shows the real email, and the saved days stay in
  the browser.
- **Polish.** A softer page change, a small press on primary buttons, a nav pill
  that glides between items, and a progress bar between the three check-in
  steps.

## Design rules in force

Colours come from `src/theme.ts` only. A page must not hold a hex value: the
`tokens.colors.*` values are CSS variables, so they follow the mode.

### Palette

| Name | Light | Dark |
| --- | --- | --- |
| background | `#FAF4E8` | `#191710` |
| surface | `#FFFCF5` | `#231F17` |
| surface elevated | `#F2EADB` | `#2C2820` |
| surface sunken | `#F4EEE1` | `#1E1B13` |
| border | `#E2D7C1` | `#3B3527` |
| border strong | `#CFC1A4` | `#4E4633` |
| text | `#221F19` | `#F5EEDD` |
| muted text | `#6E6455` | `#B3A791` |
| soft text | `#706655` | `#9B9078` |
| primary | `#4A5726` | `#A9C06B` |
| primary dark | `#38421D` | `#8AA352` |
| primary soft | `#E9ECDA` | `#2A2F1F` |
| text on primary soft | `#33401C` | `#DCE7BD` |
| text on primary | `#FBF7EC` | `#171B10` |
| accent | `#B4562F` | `#E0805A` |
| accent soft | `#F7E4D9` | `#3A2820` |
| accent text | `#8C3F20` | `#F0B394` |
| gold | `#C79A3C` | `#DDB45E` |
| gold ink | `#8E6818` | `#DDB45E` |
| good | `#49733D` | `#7FB37A` |
| warn | `#966516` | `#DDB45E` |
| focus ring | `#6E7F3A` | `#BCCE8C` |

There is no red in the app. Error and warning states use the warm ochre or gold,
and the stress slider runs from the good green to the warn ochre. Light surfaces
stay warm parchment rather than pure white, and dark mode is a warm off-black,
never pure black.

### Type

Inter, loaded from `@fontsource/inter`, weights 400, 500, 600 and 700.

- `h1` 28px / 700, line height 1.25
- `h2` 20px / 600, line height 1.3
- `body1` 16px / 400, line height 1.5
- `subtitle2` 14px / 500
- `caption` 12px / 400
- `button` 14px / 500, no capitals
- Kicker: 11px, 600, uppercase, letter spacing 0.12em

### Space and shape

One scale, in `tokens.space`: **4, 8, 12, 16, 24, 32, 48**. Use the step that
fits; do not write a number that is not on the scale.

- Page gaps: 24px between blocks (`pageStackSx` in `motion/styles.ts`).
- Card padding: 24px. Title to content inside a card: 16px.
- Page padding: 16px on mobile, 32px on desktop. Container max width 1100px.
- Radii: card 12px, control 8px, pill 999px.
- Touch targets are at least 44px on every control.
- Long text is capped at 66 characters a line (`tokens.layout.measure`).
- Depth is one elevation per mode, plus one hover elevation:
  `tokens.shadows.card` and `tokens.shadows.lift`. Cards also carry a 1px inner
  top highlight and a dot grid at 5 to 7% in a warm neutral. Do not add a
  shadow of your own.

### Light and dark

The choice is saved in localStorage as `mp.theme` (`light` or `dark`). With no
saved value the app follows `prefers-color-scheme`. `applyStoredTheme()` runs
before the first paint, so a dark screen never flashes light. The toggle is an
icon button in the app bar and a switch in Settings.

Local keys:

| Key | What it holds |
| --- | --- |
| `mp.theme` | `light` or `dark` |
| `sb-<project>-auth-token` | The Supabase session. Keeps the person signed in across reloads. |
| `mp.entries` | Every saved day, same shape as `mock/entries.ts` |
| `mp.draft` | The check-in in progress |
| `mp.voiceTranscript` | Typed copy of the voice note, inside the draft |
| `mp.lastVoiceSeconds` | Voice length for the Done page |
| `mp.terms`, `mp.voiceConsent` | The two welcome consents |
| `mp.shareData`, `mp.reminderOn`, `mp.reminderSound` | The Settings switches |

### Motion

All timing, easing and distance lives in **`src/motion.ts`**. A page must not
write its own numbers; read them from there (or from `tokens.motion`, which is
built from the same values).

| Name | Value | Used for |
| --- | --- | --- |
| fast | 120ms | colour, chips, small state changes |
| base | 180ms | page enter, cards, notices |
| slow | 260ms | nav pill, step bar, the sign-in card |
| enter curve | `cubic-bezier(0.22, 1, 0.36, 1)` | everything that arrives |
| leave curve | `cubic-bezier(0.4, 0, 1, 1)` | everything that goes |
| travel | 8px enter, 2px hover lift, 4px settle, 6px notice | |

Rules that hold everywhere:

- **Page change:** the old view fades out first (120ms), the scroll goes to the
  top, then the new view fades in with an 8px rise (180ms). The three check-in
  steps slide 8px from the right when going forward, from the left when going
  back.
- **Cards and rows:** fade 40ms apart, four at most (`staggerChildrenSx`).
- **Counts:** a score counts up once on mount, in 600ms, and never loops.
  `useCountUp` also sets the final value if frames are throttled.
- **Chart:** the line draws once, the bars grow once, 30ms apart.
- **Press:** primary buttons and toggles only, to 0.995.
- **Voice:** the ring breathes every 2.4s while recording, and is still when not.
- `prefers-reduced-motion: reduce` turns all of it off, in CSS and in the chart
  and page wrapper, so nothing moves and nothing stays hidden.
- The crisis page has no animation at all.

### Focus

Every control shows a 2px focus ring, offset 2px: `#6E7F3A` in light,
`#BCCE8C` in dark. It comes from the theme, so links, buttons, switches and the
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
  motion.ts           the one motion scale: times, curves, distances
  types.ts            shared data types
  lib/
    supabase.ts       the one Supabase client, or null without env vars
    auth.ts           signIn, signUp, signOut, getUser, useUser
    safety.ts         the keyword list for the safety card
  mock/               sample entries and profile
  pages/              one file per route
  components/
    AppShell.tsx      top bar, mobile bar, page frame
    theme/            mode provider and storage
    motion/           page transition, stagger helpers, count-up, reduced motion
    ui/               PageTitle, SurfaceCard, EmptyState, DisclaimerLine, Kicker
    today/            steps row, week dots, loading and error states
    welcome/          explainer card, loading and error states
    dashboard/        chart, bars, score, direction, recent rows, helpers
    support/          help cards
    settings/         setting row, local storage helpers
    checkin/          draft, entry store, safety card, step progress
```

## Sign-in

Sign-in uses Supabase Auth. The browser talks to the project directly with the
public anon key. `src/lib/supabase.ts` holds the one client, and
`src/lib/auth.ts` is the only file that knows the provider.

- `signIn({ email, password })` calls `supabase.auth.signInWithPassword`.
- `signUp({ email, password })` calls `supabase.auth.signUp`. With email
  confirmation off, the session comes back at once and the person goes on to
  `/today`.
- `signOut()` clears the session, then clears the in-memory user either way.
- `getUser()` reads `supabase.auth.getUser()`. `useUser()` subscribes to
  `onAuthStateChange`, so a reload keeps the person signed in and a sign-out
  clears them in every tab.
- A leftover `mp.user` from the old local account is removed once, on load and
  on sign-out, so nobody stays half signed in.

### Saved entries are still local

Login is the only thing on Supabase. There are no tables and no rows: every
check-in still lives in `mp.entries` in the browser, and it does not follow the
person to another device. Clearing site data still deletes it.

### Error text

Supabase errors become short, calm sentences with no codes. Amber, never red.

| What went wrong | What the page says |
| --- | --- |
| Wrong email or password | `That email or password does not match.` |
| Email already signed up | `An account with that email already exists. Try signing in instead.` |
| Password under 8 characters | `Use a password of at least 8 characters.` |
| No network | `Could not reach the sign-in service. Check your connection and try again.` |
| Bad email format | `Enter a valid email address.` |
| Too many attempts | `Too many attempts just now. Wait a moment and try again.` |
| Anything else | `We could not sign you in right now. Try again in a moment.` |

## Mock today, real later

- `src/mock/entries.ts` holds 14 sample days. They are copied into `mp.entries`
  the first time the app runs, or when that key is missing. After that the
  browser copy is the truth, and a check-in survives a reload.
- `src/mock/profile.ts` holds one sample student. A signed-in user overrides the
  name and email on the Settings card.
- There is no backend call beyond sign-in. The score, the parts and the advice
  are calculated in `Context.tsx` from the sliders.
- The safety card is a keyword check in `src/lib/safety.ts`. It is not a model
  and it is not a diagnosis.

## Known gaps

- **Login only.** Supabase Auth handles sign-in, but there is no table and no
  sync: the saved days stay in this browser. The seam for more is
  `src/lib/auth.ts` and a `supabase.from(...)` call.
- **The voice transcript is not saved with the entry.** It stays in the draft
  and is used only for the safety check. There is no speech-to-text yet.
- **Delete all my data** clears the saved days, the draft, the two welcome
  consents and the four Settings switches, and the list empties at once. It does
  not clear `mp.theme` and it does not sign you out.
- **Build size.** `npm run build` prints a warning that one chunk is larger than
  500 kB. It still builds. Code splitting is the fix when it matters.
- **No video.** The consent row exists, but there is no video check-in.
- **Rozan** is listed on the crisis page without a number, because no number was
  supplied for this version. Ask the student support office for the current one.
