import React, { useState } from "react";
import PreferencesForm from "./components/PreferencesForm.jsx";
import MovieCard from "./components/MovieCard.jsx";

const DEFAULT_FORM = {
  moodPrompt: "Suggest movies for a rainy night",
  genre: "Romance",
  mood: "Relaxed",
  count: 5,
};

export default function App() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      setMovies(data.recommendations);
    } catch (err) {
      setError(err.message || "Failed to fetch recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <header className="relative overflow-hidden pt-20 pb-16 text-center">
        <div
          className="absolute inset-x-0 top-0 -z-10 h-full"
          style={{
            background:
              "radial-gradient(circle at top, rgba(219,169,52,0.12), transparent 55%)",
          }}
        />

        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold-400/80">
          AI POWERED MOVIE DISCOVERY
        </p>

        <h1 className="mt-4 font-display text-5xl font-bold text-cream sm:text-6xl">
          Marquee
        </h1>

        <p className="mx-auto mt-5 max-w-2xl px-4 text-base leading-7 text-gray-400">
          Describe your perfect movie night and let AI curate
          personalized recommendations with explanations.
        </p>

        <div className="mx-auto mt-8 h-px w-48 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
      </header>

      {/* MAIN */}
      <main className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr] items-start">
          
          {/* LEFT PANEL */}
          <PreferencesForm
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
            loading={loading}
          />

          {/* RIGHT PANEL */}
          <div className="min-h-[400px]">
            {error && (
              <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                ⚠ {error}
              </div>
            )}

            {!error && movies.length === 0 && !loading && (
              <div className="rounded-3xl border border-ink-700 bg-ink-900/20 py-24 px-8 text-center backdrop-blur-sm">
                <div className="mb-5 text-5xl">🍿</div>

                <h3 className="mb-3 font-display text-3xl text-cream">
                  Ready for Movie Night?
                </h3>

                <p className="mx-auto max-w-md text-gray-400 leading-7">
                  Tell us what you're in the mood for, and our AI
                  will recommend movies tailored specifically
                  to your taste.
                </p>
              </div>
            )}

            {loading && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {Array.from({ length: form.count }).map((_, i) => (
                  <div
                    key={i}
                    className="h-64 animate-pulse rounded-3xl border border-ink-700 bg-ink-900/70"
                    style={{
                      animationDelay: `${i * 100}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            {!loading && movies.length > 0 && (
              <>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-3xl text-cream">
                      Recommended For You
                    </h2>

                    <p className="mt-2 text-sm text-gray-400">
                      {movies.length} AI-curated movie suggestions
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {movies.map((movie, i) => (
                    <MovieCard
                      key={`${movie.title}-${i}`}
                      movie={movie}
                      index={i}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}