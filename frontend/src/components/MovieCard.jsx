import React from "react";

const ACCENTS = [
  {
    chip: "bg-gold-500/15 text-gold-300 border-gold-500/20",
    bar: "from-gold-500 to-gold-300",
  },
  {
    chip: "bg-rose-500/15 text-rose-300 border-rose-500/20",
    bar: "from-rose-500 to-rose-400",
  },
  {
    chip: "bg-sky-500/15 text-sky-300 border-sky-500/20",
    bar: "from-sky-500 to-sky-300",
  },
  {
    chip: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
    bar: "from-emerald-500 to-emerald-300",
  },
];

export default function MovieCard({ movie, index }) {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <div
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-ink-700
        bg-ink-900/90
        backdrop-blur-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-gold-500/30
        hover:shadow-2xl
        hover:shadow-black/40
      "
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Accent Bar */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${accent.bar}`}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl text-cream leading-tight">
              {movie.title}
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              {movie.year}
            </p>
          </div>

          <div className="rounded-xl border border-gold-500/20 bg-gold-500/10 px-3 py-2 text-sm font-semibold text-gold-300">
            ⭐ {movie.rating?.toFixed(1)}
          </div>
        </div>

        {/* Genres */}
        <div className="mt-5 flex flex-wrap gap-2">
          {movie.genres?.map((genre) => (
            <span
              key={genre}
              className={`rounded-full border px-3 py-1 text-xs font-medium ${accent.chip}`}
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Cast */}
        {movie.cast?.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
              Cast
            </p>

            <p className="text-sm leading-7 text-gray-300">
              {movie.cast.join(" • ")}
            </p>
          </div>
        )}

        {/* Why Recommended */}
        <div className="mt-6 border-t border-ink-700 pt-5">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gold-400">
            Why AI Recommended This
          </p>

          <p className="text-sm leading-7 text-gray-300">
            {movie.whyItMatches}
          </p>
        </div>
      </div>
    </div>
  );
}