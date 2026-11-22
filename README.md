# YourNextWatch

A personalized movie and TV series discovery engine powered by dual-signal **plot + audience review** semantic embeddings, language-aware regional cinema prioritization, live **Rocchio** relevance feedback, and instant semantic vibe filtering.

---

## Features

- **Movies & TV Shows Discovery**: Switch seamlessly between global/regional **Movies** and **TV Shows** from the landing hero, browse trending releases in responsive row-aligned grids, or live-search by title, language, genre, or director/creator.
- **Unlimited Taste Seeds**: Pick as many movies or series as you want as taste seeds, inspect their details, or append any recommended title back into your seed list to refine comparisons.
- **Language-Aware Semantic ML Engine**: Encodes narrative plots (`0.55` weight) and audience review sentiment (`0.45` weight) into normalized 192-dimensional embeddings, prioritizing regional and original-language matches alongside thematic similarity.
- **Live Behind-the-Scenes Discovery & Model Analysis**: Full-screen discovery animation streaming pipeline stages during training, followed by an expandable **Model Analysis** summary bubble explaining how your matches were chosen.
- **Live Rocchio Feedback (`Love This` / `Not For Me`)**: Dynamically shifts your taste vector (`α=1.0, β=0.85, γ=0.35`), promotes liked titles to the top, filters out disliked themes, and displays a **Taste Match Confidence** bar on every card.
- **Semantic Vibe Filter Chips**: Instantly refine your recommendation grid by `Slow Burn`, `High Energy`, `Dark / Moody`, `Feel-Good`, or `Mind-Bending`.
- **Shareable Taste Profile Links**: Generate a URL encoding your media type, taste seeds, feedback state, active vibe, and top 3 matches—opening the link restores the full personalized session.
- **Works Online or 100% Offline**: Connects to the TMDB v3 API for live trending titles, search, posters, trailers, and streaming providers when `TMDB_API_KEY` is configured, and falls back smoothly to the built-in curated movie and TV show knowledge base when offline.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Server & ML Engine**: Node.js, Express (`server.ts`), custom TypeScript vector recommender (`src/ml/recommender.ts`)
- **Optional Python ML Backend**: FastAPI, Uvicorn, Sentence-Transformers, scikit-learn (`backend/`)

---

## Prerequisites

- **Node.js** `v20` or `v22` LTS (includes `npm`) — download from [nodejs.org](https://nodejs.org)
- *(Optional)* **TMDB v3 API Key** for live catalog search, posters, trailers, and watch providers — free at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
- *(Optional)* **Python 3.10+** if you want to run the standalone FastAPI ML service in `backend/`

Verify your Node.js installation:

```bash
node -v
npm -v
```

---

## Local Setup Instructions

### 1. Download or Clone the Project

```bash
git clone <your-repo-url>
cd <project-folder>
```

*(If you downloaded a ZIP archive, extract it and open a terminal inside the extracted folder.)*

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Your `.env` File

`server.ts` loads environment variables from **`.env`** in the project root (not `.env.example`). Create a `.env` file and configure it for either **Online (TMDB)** or **Offline** mode:

#### Option A — Local with Live TMDB Data (Recommended)

```env
TMDB_API_KEY="your_tmdb_v3_api_key"
PYTHON_BACKEND_URL=""
```

#### Option B — 100% Offline Mode (No Internet Required)

```env
TMDB_API_KEY=""
PYTHON_BACKEND_URL=""
```

> **Note**: Never commit real API keys to `.env.example` or version control. Keep personal keys strictly inside `.env`.

### 4. Start the Development Server

```bash
npm run dev
```

The Express + Vite server will start on **port 3000**. Open your browser to:

```text
http://localhost:3000
```

---

## Running 100% Offline

Once `npm install` has completed, you can disconnect from the internet and run `npm run dev` with `TMDB_API_KEY=""`:

- **Works fully offline**: Trending/curated Movies & TV Shows grids, local search (title, director, language, genre, cast), taste-seed selection, ML analysis animation, recommendation ranking, Vibe filter chips, live Like/Dislike Rocchio re-ranking, and shareable links.
- **Requires internet**: Live TMDB lookups beyond the built-in curated catalog, YouTube trailer embeds in the preview modal, and Google Fonts from `index.html` (browsers automatically fall back to local system fonts when offline).

---

## Production Build

To compile the frontend into `dist/` and serve the optimized production bundle:

```bash
npm run build
```

Then start the server in production mode:

- **macOS / Linux**:
  ```bash
  NODE_ENV=production npx tsx server.ts
  ```
- **Windows (PowerShell)**:
  ```powershell
  $env:NODE_ENV="production"; npx tsx server.ts
  ```

Open `http://localhost:3000`.

---

## Optional: Running the Python FastAPI ML Backend

By default, all `/api/*` endpoints run directly inside the Node.js TypeScript engine (`src/ml/recommender.ts`). If you want Express to proxy `/api/*` calls to the optional Python FastAPI service in `backend/`:

1. Create a virtual environment and install Python dependencies:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate   # On Windows PowerShell: .venv\Scripts\Activate.ps1
   pip install -r backend/requirements.txt
   ```
2. Start the FastAPI server on port `8000`:
   ```bash
   uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
   ```
3. Set `PYTHON_BACKEND_URL` in `.env` and start the Node server:
   ```env
   PYTHON_BACKEND_URL="http://127.0.0.1:8000"
   ```
   ```bash
   npm run dev
   ```

*(If the Python service is stopped or unreachable, `server.ts` automatically falls back to the built-in TypeScript ML engine.)*

---

## Scripts & Testing

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Express + Vite middleware dev server on `http://localhost:3000` |
| `npm run build` | Builds the production Vite bundle into `dist/` |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npx tsx --test src/ml/recommender.test.ts` | Runs the ML recommendation & Rocchio unit test suite |
| `npm run clean` | Removes `dist/` |

---

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/movies/trending?page=1&type=movie\|tv` | Fetches trending movies or TV shows (TMDB or built-in catalog) |
| `GET` | `/api/movies/search?q=<query>&type=movie\|tv` | Searches by title, director/creator, genre, language, or keywords |
| `GET` | `/api/movies/:movieId/preview?type=movie\|tv` | Returns full metadata, reviews, trailer key, and watch providers |
| `POST` | `/api/recommend/init` | Initializes a taste session from `confirmed_movie_ids` and `media_type` |
| `POST` | `/api/recommend/feedback` | Applies Rocchio `liked_ids` / `disliked_ids` updates and re-ranks matches |

---

## Project Structure

```text
├── server.ts                       # Express API server & Vite dev/prod entrypoint (port 3000)
├── index.html                      # App HTML entry point & fonts
├── .env.example                    # Environment variable template
├── backend/                        # Optional Python FastAPI ML service
│   ├── main.py
│   ├── ml_recommender.py
│   └── requirements.txt
└── src/
    ├── App.tsx                     # Main multi-stage application shell
    ├── index.css                   # Tailwind CSS v4 theme & typography tokens
    ├── types/movie.ts              # Shared Movie/TV & ML diagnostic TypeScript interfaces
    ├── ml/
    │   ├── recommender.ts          # 192-D TF-IDF + concept-axis embeddings & Rocchio engine
    │   ├── recommender.test.ts     # Node test runner suite for ML ranking & feedback
    │   ├── vibes.ts                # Semantic vibe classifier for filter chips
    │   ├── tmdbClient.ts           # TMDB v3 API client with caching & language formatting
    │   ├── seedMovies.ts           # Curated offline movie catalog
    │   └── seedTvShows.ts          # Curated offline TV series catalog
    ├── components/
    │   ├── TopBar.tsx              # Floating projector logo, scroll-aware framed header
    │   ├── SelectionTray.tsx       # Bottom seed tray & training launcher
    │   ├── InspectionDrawer.tsx    # Seed inspector drawer
    │   ├── AnalysisStage.tsx       # Full-screen discovery constellation & diagnostic console
    │   ├── AnalysisSummaryBubble.tsx # Expandable plain-English ML breakdown bubble
    │   ├── RecommendationCard.tsx  # Match card with confidence bar & feedback actions
    │   ├── MovieDetailModal.tsx    # Preview modal with trailer & watch providers
    │   ├── ShareProfileModal.tsx   # Shareable profile link & top-3 matches dialog
    │   └── PosterArtwork.tsx       # Poster renderer with graceful fallback art
    └── assets/images/              # Bundled fallback poster & backdrop assets
```

---

## Troubleshooting

- **Port 3000 already in use**: Stop whatever process is listening on port `3000` (e.g., `lsof -i :3000` on macOS/Linux or `netstat -ano | findstr :3000` on Windows), then re-run `npm run dev`.
- **Only curated posters show up**: Make sure your TMDB key is saved in `.env` (not `.env.example`) as `TMDB_API_KEY="your_key"`, then restart `npm run dev`.
- **TypeScript or dependency errors after pulling updates**: Delete `node_modules` and reinstall with `npm install`, then verify with `npm run lint`.
