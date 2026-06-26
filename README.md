# AI Movie Recommendation System

React + Node/Express + LangChain app that generates personalized movie picks with a "why this matches you" explanation, based on a free-text mood prompt, genre, mood, and how many movies you want.

## Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **AI:** LangChain `withStructuredOutput` (Zod schema) over Google Gemini or OpenAI — picks whichever API key you provide

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and add **one** API key:
- `GOOGLE_API_KEY` — get a free key at https://aistudio.google.com/app/apikey (recommended, free tier)
- or `OPENAI_API_KEY` — https://platform.openai.com/api-keys

Run the backend:
```bash
npm run dev
```
It starts on `http://localhost:5000`.

## 2. Frontend setup

In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
It starts on `http://localhost:5173` and proxies `/api` calls to the backend.

Open `http://localhost:5173` in your browser.

## How it works
1. User fills in a free-text mood prompt ("Suggest movies for a rainy night"), genre, mood, and count.
2. Frontend POSTs to `/api/recommend`.
3. Backend builds a LangChain prompt + structured-output schema (Zod) describing exactly what fields a movie recommendation must have (title, year, genres, rating, cast, whyItMatches).
4. The LLM (Gemini or OpenAI) returns strictly-typed JSON matching that schema — no manual JSON parsing/cleanup needed.
5. Frontend renders each movie as a card, styled like the reference design (rating badge, genre tags, "why this matches you" highlight box).

## Project structure
```
ai-movie-recs/
├── backend/
│   ├── server.js                 # Express app entrypoint
│   ├── routes/recommend.js       # POST /api/recommend
│   ├── services/langchainService.js  # LangChain prompt + structured output + model selection
│   └── .env.example
└── frontend/
    ├── index.html
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        └── components/
            ├── PreferencesForm.jsx
            └── MovieCard.jsx
```

## Extending it
- Swap Gemini/OpenAI for any other LangChain chat model — just add a branch in `getModel()`.
- Add a "save to watchlist" feature with a simple JSON file or MongoDB.
- Add streaming responses using LangChain's `.stream()` instead of `.invoke()`.
- Add poster images by calling the TMDB API after generation and matching by title+year.
