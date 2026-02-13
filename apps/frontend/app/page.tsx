import Image from "next/image";
import Link from "next/link";
import { Play, Star, Clock, ChevronRight } from "lucide-react";
import { movies } from "./lib/mock-data";
import { MovieCard } from "./components/MovieCard";

export default function HomePage() {
  const nowShowing = movies.filter((m) => m.isNowShowing);
  const upcoming = movies.filter((m) => !m.isNowShowing);
  const featured = nowShowing[0];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <Image
          src={featured.backdrop}
          alt={featured.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/80 to-transparent" />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 flex items-end pb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              {featured.genre.map((g) => (
                <span
                  key={g}
                  className="text-xs bg-secondary/60 text-text-muted px-2.5 py-1 rounded-lg"
                >
                  {g}
                </span>
              ))}
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl text-text mb-2 text-glow">
              {featured.title}
            </h1>
            <p className="text-text-muted text-sm mb-1">{featured.titleEn}</p>
            <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
              <span className="flex items-center gap-1 text-cta">
                <Star size={14} fill="currentColor" />
                {featured.rating}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {featured.duration}분
              </span>
              <span>{featured.ageRating}</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-6 line-clamp-2">
              {featured.synopsis}
            </p>
            <Link
              href={`/movies/${featured.id}`}
              className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-bg font-semibold px-6 py-3 rounded-xl transition-colors duration-200 cursor-pointer"
            >
              <Play size={18} fill="currentColor" />
              지금 예매하기
            </Link>
          </div>
        </div>
      </section>

      {/* Now Showing */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-2xl text-text">현재 상영중</h2>
          <span className="text-sm text-text-muted">
            {nowShowing.length}편 상영중
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {nowShowing.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl text-text">개봉 예정</h2>
            <ChevronRight size={20} className="text-text-muted" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {upcoming.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
