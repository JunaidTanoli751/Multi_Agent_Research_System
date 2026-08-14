# ResearchAI — Frontend

A React + Vite + Tailwind dashboard for the multi-agent research FastAPI backend
(`POST /research`, `GET /research/{job_id}`, `GET /research`, `GET /health`).

This project only *consumes* that API — it does not modify or include the backend.

## 1. Install dependencies

```bash
npm install
```

## 2. Configure the backend URL

A `.env` file is already included pointing at your local backend:

```
VITE_API_URL=http://127.0.0.1:8000
```

Change it if your FastAPI server runs elsewhere, then restart the dev server.

## 3. Start the dev server

```bash
npm run dev
```

This opens the app at `http://localhost:5173`. Make sure your FastAPI backend
(`uvicorn main:app --reload`) is running at the URL configured above — the
navbar's "API online / offline" indicator reflects `GET /health`.

## 4. Build for production

```bash
npm run build
npm run preview   # optional local preview of the production build
```

The production build is written to `dist/`.

## Project structure

```
src/
├── components/    # Navbar, ResearchInput, AgentProgress, ResearchHistory,
│                  # ReportViewer, CriticCard, SearchResults, ScrapedContent, ...
├── pages/
│   └── Dashboard.jsx   # orchestrates the research flow + polling
├── services/
│   └── api.js     # all fetch() calls to the FastAPI backend live here
├── App.jsx
├── main.jsx
└── index.css
```

## Notes

- Polling: after `POST /research`, the app polls `GET /research/{job_id}` every
  2.5s until status is `completed` or `failed`, then stops.
- The agent progress rail shows an honest, ambient "working" state while the
  job is running — the backend doesn't expose which of the four agents is
  currently active, so the UI never claims a specific agent finished until the
  whole job is marked `completed`.
