# Job Processing Wizard

Full-stack demo: a React 3-step wizard that creates backend jobs and tracks them in real time via WebSocket or HTTP polling.

---

## Part 0 — Design Overview

### User Scenarios

**Scenario 1 — WebSocket (real-time progress)**

1. User opens the app and picks a processing option (Step 1).
2. User enters their weight in kg or lbs and taps **Continue** (Step 2).
3. User taps **Start via WebSocket** (Step 3).
4. A job is created on the backend (`POST /jobs`). The browser opens a WebSocket connection to `ws://.../ws/jobs/:id`.
5. The server runs a 3-step pipeline, broadcasting `{ status, progress }` updates after each step.
6. The circular progress ring animates from 0 → 100 %. When status = `done` the result card is shown.
7. User taps **Reset** → returns to Step 1.

**Scenario 2 — HTTP polling (indeterminate)**

1–3. Same as above.
4. User taps **Start via HTTP**.
5. A job is created (`POST /jobs`). The browser polls `GET /jobs/:id` every 1.5 s.
6. A spinning indeterminate ring plays during processing. When status = `done` the result card is shown.
7. User taps **Reset** → returns to Step 1.

---

### How Job Processing Works

```
POST /jobs
  │
  ├─ insert row  (status: queued)
  └─ startPipeline() — fire & forget (void)
        │
        ├─ update status → processing, progress 0
        ├─ Step A  (delay)  → progress 33 %
        ├─ Step B  (delay)  → progress 66 %
        ├─ Step C  (delay)  → progress 99 %
        └─ update status → done, progress 100, result JSON
```

After every step the server calls `wsManager.broadcast(jobId, payload)` which pushes the update to every WebSocket subscriber for that job. `GET /jobs/:id` reads the current row from SQLite, so both transports read from the same source of truth.

---

### Flow Diagram

```
┌──────────┐     POST /jobs      ┌─────────────┐
│  Browser │ ──────────────────► │  Express API │
│          │ ◄────────────────── │  handlers.ts │
│  step 3  │    { id, status }   └──────┬───────┘
│          │                            │ startPipeline()
│          │                     ┌──────▼───────┐
│  WS mode │                     │  jobService  │
│          │  ws://.../jobs/:id  │  + pipeline  │
│          │ ◄═══════════════════│  runner.ts   │
│          │  { status, progress }│             │
│          │                     └──────┬───────┘
│ HTTP mode│                            │ read
│          │   GET /jobs/:id     ┌──────▼───────┐
│          │ ──────────────────► │    SQLite    │
│          │ ◄────────────────── │  jobs table  │
└──────────┘   { status, ... }   └─────────────┘
```

---

## Delivery

| Item | Link |
|---|---|
| Frontend | *(Firebase Hosting URL)* |
| Backend | *(deployed API URL)* |
| GitHub | *(repo URL)* |

---

## Local Setup

### Prerequisites
- Node.js 20+

### Docker Compose

With Docker installed, start the frontend and backend in one command:

```bash
docker compose up --build
```

Open `http://localhost:5173`. The API and WebSocket server are exposed at
`http://localhost:3001`; SQLite job data is persisted in the `server-data`
Docker volume.

### Backend

```bash
cd server
npm install
npm run dev       # http://localhost:3001
```

### Frontend

```bash
cd client
npm install
npm run dev       # http://localhost:5173
```

API base URL and WebSocket URL are configured in `client/src/shared/constants/api.ts`.

---

## Architecture

### Frontend — Feature-Sliced Design (FSD)

Strict one-way dependency rule: `app → pages → widgets → features → entities → shared`.

```
src/
  app/           App.tsx, ErrorBoundary, global tokens
  pages/
    wizard/      WizardPage — owns step routing, lifts state
  widgets/
    wizard-shell WizardShell + WizardHeader (progress bar, back button)
  features/
    step-select  OptionCard, useStepSelect
    step-number  UnitToggle, BigNumberInput, InfoCard, useStepNumber
    job-runner   WSRunner, HTTPRunner, JobControls, CircularProgress,
                 TestimonialCard, useJobWebSocket, useJobPolling
  entities/
    job          Job type, jobApi (POST /jobs, GET /jobs/:id)
  shared/
    ui            Button, ProgressBar, Spinner (purely presentational)
    lib           apiFetch, createWebSocket
    constants     BASE_URL, WS_BASE_URL
```

**Key patterns used:**

| Pattern | Where |
|---|---|
| Strategy (GoF) | `RUNNER_STRATEGY` map in `JobRunner.tsx` — selects `WSRunner` or `HTTPRunner` without a switch |
| Facade (GoF) | `useJobWebSocket` / `useJobPolling` — single surface hiding all network code |
| Adapter (GoF) | `jobApi.ts` — wraps `apiFetch` into domain-level calls |
| Container / Presentational | `WizardPage` owns all state; feature UIs are stateless and receive props |
| Information Expert (GRASP) | State lives next to the data that knows it (`useStepNumber`, `useStepSelect`) |
| Error Boundary | Class component in `app/` catches render errors across the whole tree |
| Code splitting | `WizardPage` is `lazy()`-loaded → separate JS chunk |
| React Compiler | `babel-plugin-react-compiler` — no manual `useMemo`/`useCallback` needed |

---

### Backend — Layered Architecture

```
server/src/
  index.ts            bootstrap (createApp + listen)
  app.ts              Express + WebSocket server factory (testable)
  api/
    routes.ts         POST /jobs, GET /jobs/:id
    handlers.ts       thin handlers — validate input, delegate to service
  jobs/
    jobService.ts     createJob(), getJob(), startPipeline()
    jobRepository.ts  SQLite read/write (better-sqlite3, sync API)
    jobTypes.ts       Job, JobStatus, CreateJobPayload
  pipeline/
    runner.ts         sequential step executor, weight-based progress
    steps/
      stepA.ts        stub step (setTimeout delay)
      stepB.ts        stub step
      stepC.ts        stub step
  ws/
    wsManager.ts      Map<jobId, Set<WebSocket>>, broadcast()
```

**Adding a new pipeline step** — open `runner.ts`, append one object to the `STEPS` array:

```ts
{ weight: 20, run: async (input) => stepD(input.value) }
```

Adjust weights so they still sum to 100. No other file needs to change.

**Job lifecycle:**

```
queued → processing → done
                    ↘ failed
```

**Input validation (`POST /jobs`):**
- `option` — required, must be a non-empty string
- `value` — required, must be a finite number > 0 (guards against `NaN`, `Infinity`, negative values)
- Missing/invalid → `400 Bad Request`
- Unknown job id → `404 Not Found`

**Database:** SQLite via `better-sqlite3` (synchronous). Schema:

```sql
CREATE TABLE IF NOT EXISTS jobs (
  id         TEXT    PRIMARY KEY,
  status     TEXT    NOT NULL,
  progress   INTEGER NOT NULL DEFAULT 0,
  result     TEXT,
  created_at INTEGER NOT NULL
);
```

**Test coverage:** 99 % statements / 100 % functions (Jest + @swc/jest).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite 8 |
| Styling | Plain CSS with design tokens (CSS variables) |
| Backend | Node.js, Express, `ws` (WebSocket) |
| Database | SQLite (`better-sqlite3`) |
| Testing | Jest, @swc/jest, supertest |
