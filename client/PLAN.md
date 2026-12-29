# Project Plan – Frontend Implementation

This document outlines the five incremental milestones for building the React + Vite frontend for **The Living City**.  Each milestone focuses on a single feature set, keeps the codebase small, and makes it easy to test and iterate.

## Milestone 1 – Project Bootstrap & Data Polling

1. **Vite + React scaffold**
   - Run `npm create vite@latest . --template react` inside `client/`.
   - Install Tailwind CSS (or keep plain CSS if preferred).
   - Verify the dev server runs on `http://localhost:5173`.

2. **Global state & polling**
   - Create a `CityContext` (React Context + useReducer) to hold the latest city snapshot.
   - Implement a `useCityPoller` hook that:
     * Calls `GET /api/city` every 2 s.
     * Keeps the last successful response in state.
     * Detects connection loss (network error or non‑200 status) and shows a persistent banner **“Connection lost – retrying…”**.
     * Auto‑retries every 2 s until a successful fetch.
   - Show an initial loading spinner until the first successful fetch.

3. **UI layout**
   - Minimal layout: header with title, main area for city content, footer for the reset button (see Milestone 5).
   - Keep styling simple; Tailwind classes for layout and spacing.

---

## Milestone 2 – City Summary & District Cards

1. **City Summary**
   - Render the averages (`avgTraffic`, `avgPower`, `avgPollution`) and `happiness` from the city snapshot.
   - Use the color rules:
     * 0–39 → green
     * 40–69 → yellow
     * 70–100 → red
   - Display each metric with a colored badge or text.

2. **District Cards**
   - Render four cards (Residential, Commercial, Industrial, Green Zone).
   - Each card shows:
     * District name
     * Traffic, Power, Pollution numbers
     * Power status icon (disabled style when `powerOn` is false)
   - Apply the same color rule to each numeric value.
   - When `powerOn` is false, dim the card (e.g., opacity‑50, dark background).

---

## Milestone 3 – Action Buttons & Interaction

1. **Action Buttons**
   - For each district card, add three buttons: **Add Bus**, **Plant Trees**, **Toggle Power**.
   - Each button triggers a `POST /api/districts/:id/action` with `{ action: "<name>" }`.
   - While the request is pending, disable the button and show a spinner or “In‑progress” label.
   - On success:
     * Show a temporary toast or banner with the `message` from the response.
     * Flash the card background briefly (e.g., green flash) to indicate success.
   - On error:
     * Show an error toast with the `error` message.

2. **Optimistic UI** (optional but encouraged)
   - Update the local district state immediately for `add_bus` and `toggle_power` where possible, then revert if the API fails.

---

## Milestone 4 – Active Event Alert & Event Log

1. **Active Event Alert**
   - If a district’s `activeEvent` is not `null`, display an alert banner on that card.
   - Show the event type (e.g., TRAFFIC_JAM, POWER_OUTAGE) and a live elapsed timer calculated from `startedAt`.
   - Update the timer every second.

2. **Event Log**
   - Create a component that fetches `GET /api/events?since=<timestamp>`.
   - Show events in reverse chronological order (newest first).
   - Display `timestamp` (human‑readable), `type`, and `message`.
   - Style events by type (e.g., red for POWER_OUTAGE, blue for EVENT, etc.).

---

## Milestone 5 – Reset & Bonus Features

1. **Reset Simulation Button**
   - Add a **Reset Simulation** button in the footer.
   - On click, send `POST /api/reset`.
   - Disable the button while the request is pending.
   - On success, show a toast “Simulation reset” and refresh the city data immediately.

2. **Bonus Features** (optional, after Milestone 4)
   - **Line Chart**: Use a lightweight chart library (e.g., Recharts, Chart.js) to plot `avgTraffic`, `avgPower`, `avgPollution` over time using `/api/city/history`.
   - **Active Event Filter**: Add a toggle to show/hide districts with an active event.
   - **Mobile Responsiveness**: Ensure the grid layout collapses to one column on small screens, use Tailwind responsive utilities.

---

## Quick Reminders

- All API URLs are relative to `http://localhost:4000` (the server).  Use a base URL constant.
- Keep the polling interval at **2 s**; do not exceed to avoid unnecessary load.
- Use Tailwind classes for color rules; define utility classes for green, yellow, red badges.
- The reset button should be accessible (keyboard focus, aria‑label).
- Every UI component should be unit‑tested (optional, but recommended).

---

Happy coding!