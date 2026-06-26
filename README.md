# 🎬 Marquee – AI Movie Recommendation System

Marquee is an AI-powered movie discovery platform that provides personalized movie recommendations based on user mood, genre preferences, and natural language prompts. Each recommendation includes an AI-generated explanation describing why the movie matches the user's taste.

## ✨ Features

* 🤖 AI-powered movie recommendations using LangChain
* 🎭 Mood and genre-based filtering
* 💬 Natural language prompts for personalized suggestions
* 📝 AI-generated explanations for every recommendation
* 🎨 Modern cinematic UI built with React and Tailwind CSS
* 🔄 Structured outputs using Zod schemas
* ⚡ Support for both Google Gemini and OpenAI models

---

## 🛠 Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS

### Backend

* Node.js
* Express.js

### AI & LLM

* LangChain
* Google Gemini API
* OpenAI API
* Zod

---

## 🚀 Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Add one of the following API keys to your `.env` file:

```env
GOOGLE_API_KEY=your_google_api_key
```

or

```env
OPENAI_API_KEY=your_openai_api_key
```

Run the backend server:

```bash
npm run dev
```

The backend will start at:

```text
http://localhost:5000
```

---

## 🚀 Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at:

```text
http://localhost:5173
```

API requests are automatically proxied to the backend.

---

## ⚙️ How It Works

1. Users describe their ideal movie experience using a natural language prompt.
2. Additional preferences such as genre, mood, and number of recommendations are selected.
3. The frontend sends the data to the `/api/recommend` endpoint.
4. LangChain generates a structured prompt and validates the response using Zod schemas.
5. Gemini or OpenAI returns properly formatted movie recommendations.
6. The frontend displays each movie with ratings, genres, cast information, and personalized AI explanations.

---

## 📂 Project Structure

```text
ai-movie-recs/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── recommend.js
│   ├── services/
│   │   └── langchainService.js
│   └── .env.example
│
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

---

## 🔮 Future Improvements

* Add TMDB poster integration
* Save movies to a personal watchlist
* User authentication and profiles
* Streaming AI responses with LangChain
* Movie trailers and streaming platform links
* Watch history and recommendation analytics

---

## 🤝 Contributing

Contributions, suggestions, and feature requests are welcome. Feel free to fork the repository and submit a pull request.

---

## 📜 License

This project is licensed under the MIT License.
