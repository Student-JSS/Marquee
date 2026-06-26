import React from "react";

const GENRES = [
  "Any",
  "Romance",
  "Comedy",
  "Drama",
  "Thriller",
  "Sci-Fi",
  "Horror",
  "Fantasy",
  "Action",
];

const MOODS = [
  "Relaxed",
  "Cozy",
  "Excited",
  "Nostalgic",
  "Adventurous",
  "Thoughtful",
];

const COUNTS = [3, 4, 5, 6, 8];

export default function PreferencesForm({
  form,
  setForm,
  onSubmit,
  loading,
}) {
  const update = (key) => (e) =>
    setForm({
      ...form,
      [key]: e.target.value,
    });

  return (
    <div className="sticky top-6 rounded-3xl border border-ink-700 bg-ink-900/95 p-6 shadow-2xl shadow-black/40 backdrop-blur-md">
      
      {/* Header */}
      <div className="mb-6 border-b border-dashed border-ink-700 pb-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold-400">
          AI Movie Assistant
        </span>

        <h2 className="mt-2 font-display text-3xl leading-tight text-cream">
          Find Your Next Movie
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Get personalized recommendations powered by AI.
        </p>
      </div>

      {/* Prompt */}
      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
          Describe Your Perfect Movie Night
        </label>

        <textarea
          rows={4}
          placeholder="Rainy night, cozy movies with a happy ending..."
          value={form.moodPrompt}
          onChange={update("moodPrompt")}
          className="
            w-full
            rounded-2xl
            border
            border-ink-700
            bg-ink-950
            p-4
            text-sm
            text-cream
            placeholder:text-gray-500
            resize-none
            transition
            focus:border-gold-400
            focus:ring-2
            focus:ring-gold-500/20
            focus:outline-none
          "
        />
      </div>

      {/* Genre & Mood */}
      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
            Genre
          </label>

          <select
            value={form.genre}
            onChange={update("genre")}
            className="
              w-full
              rounded-xl
              border
              border-ink-700
              bg-ink-950
              p-3
              text-sm
              text-cream
              transition
              focus:border-gold-400
              focus:ring-2
              focus:ring-gold-500/20
              focus:outline-none
            "
          >
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
            Mood
          </label>

          <select
            value={form.mood}
            onChange={update("mood")}
            className="
              w-full
              rounded-xl
              border
              border-ink-700
              bg-ink-950
              p-3
              text-sm
              text-cream
              transition
              focus:border-gold-400
              focus:ring-2
              focus:ring-gold-500/20
              focus:outline-none
            "
          >
            {MOODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Number of Movies */}
      <div className="mt-5">
        <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
          Number of Movies
        </label>

        <select
          value={form.count}
          onChange={update("count")}
          className="
            w-full
            rounded-xl
            border
            border-ink-700
            bg-ink-950
            p-3
            text-sm
            text-cream
            transition
            focus:border-gold-400
            focus:ring-2
            focus:ring-gold-500/20
            focus:outline-none
          "
        >
          {COUNTS.map((c) => (
            <option key={c} value={c}>
              {c} Movies
            </option>
          ))}
        </select>
      </div>

      {/* Button */}
      <button
        onClick={onSubmit}
        disabled={loading}
        className="
          mt-7
          w-full
          rounded-2xl
          bg-gradient-to-r
          from-gold-400
          to-gold-500
          py-4
          text-base
          font-semibold
          text-black
          shadow-lg
          shadow-gold-500/20
          transition
          hover:scale-[1.01]
          hover:from-gold-300
          hover:to-gold-400
          active:scale-[0.98]
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {loading ? "Finding Movies..." : "✨ Get Recommendations"}
      </button>

      {/* Footer */}
      <p className="mt-4 text-center text-xs text-gray-500">
        Powered by AI • TMDB Database
      </p>
    </div>
  );
}