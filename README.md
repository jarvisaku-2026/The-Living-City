# The Living City — Frontend Dashboard

A real-time city management dashboard built for the CodeChef VIT Frontend Recruitment Task. Monitor and control four city districts through a glassmorphism UI with live polling, event alerts, and interactive actions.

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| **Live 2-second polling** | Auto-refreshes `/api/city` every 2s; manual refresh available |
| **4 District Cards** | Industrial, Commercial, Residential, Green — each with traffic, power, pollution |
| **Color-coded levels** | 0–39 Low (green) · 40–69 Medium (yellow) · 70–100 High (red) |
| **Power-off states** | Districts with `powerOn: false` render in a dark/disabled visual state |
| **Active event alerts** | `TRAFFIC_JAM` / `POWER_OUTAGE` badges with live elapsed timers |
| **Action buttons** | Add Bus (−20 traffic), Plant Trees (−15 pollution), Toggle Power |
| **Event log** | Real-time feed of ACTION / EVENT / RESOLVED entries, newest first |
| **Connection handling** | "Connection lost" banner on failure; auto-retry with last-known data preserved |
| **Error handling** | Loading skeletons, disabled buttons during requests, toast notifications for server responses |
| **Glassmorphism UI** | Rajdhani font, liquid glass cards, daytime skyline background, responsive layout |
| **History chart** | (Bonus) Happiness / pollution trend via `/api/city/history` |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Font | Rajdhani (Google Fonts) |
| Backend (provided) | Node.js / Express simulation API |

---

## 🚀 Setup Instructions

### 1. Start the Simulation Server (`server/`)

```bash
cd server
npm install        # install dependencies
npm start          # runs on http://localhost:4000
```

> **Chaos mode** (≈10% random 500 errors): `npm run start:chaos`

Keep this terminal open while developing.

### 2. Start the Frontend (`client/`)

```bash
cd client
npm install
npm run dev        # runs on http://localhost:5173
```

Open **http://localhost:5173** in your browser. The frontend proxies API calls to `http://localhost:4000`.

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/city` | All districts + city summary (avg traffic/power/pollution, happiness) |
| `GET` | `/api/city/history?limit=20` | Last N summary readings (oldest first, max 100) |
| `POST` | `/api/districts/:id/action` | Execute an action on a district |
| `GET` | `/api/events?since=<timestamp>` | Event log after timestamp (newest 50 if omitted) |

### District IDs
`residential` · `commercial` · `industrial` · `green`

### Available Actions (`POST /api/districts/:id/action`)

| Action | Effect |
|--------|--------|
| `add_bus` | Traffic −20 (decays over time). Resolves `TRAFFIC_JAM`. |
| `plant_trees` | Pollution −15 (decays over time). Requires `powerOn: true`. |
| `toggle_power` | Flips `powerOn`. Turning on resolves `POWER_OUTAGE`. |

### Response Shapes

**Success (200):**
```json
{ "ok": true, "message": "Bus route added to Commercial" }
```

**Error (400/404/500):**
```json
{ "error": "..." }
```

---

## 🖼 Screenshots

### Landing Page
![Landing Page](./screenshots/Landing-Page.png)

### Control Panel / Dashboard
![Control Panel](./screenshots/Control-Panel.png)

---

## 📖 Related Documentation

- [AI Usage Report](./AI_USE.md) — Details on AI-assisted development

---

## 📝 License

This project is a recruitment task submission for CodeChef VIT.